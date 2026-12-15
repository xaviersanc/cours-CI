"use strict";

// Lecture et validation des contributions du dossier content/ (pré-traitement n°2 : validation du format).

const fs = require("node:fs");
const path = require("node:path");
const { parseFrontmatter } = require("./frontmatter");

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FILE_NAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(-[a-z0-9]+)*)\.md$/;
const MAX_BYTES = 50 * 1024;
const MAX_FILES = 2000;
const MAX_DEPTH = 6;
const SECTIONS = ["articles", "cours", "forums"];

function isRealDate(text) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
        return false;
    }
    const date = new Date(`${text}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

// Liste récursive des fichiers .md publiables (relatifs à root, séparateur « / »). Ignore les fichiers « _… ».
function listMarkdown(root) {
    if (typeof root !== "string" || root === "") {
        throw new TypeError("root doit être un chemin non vide");
    }
    const found = [];
    const pending = [{ dir: root, depth: 0 }];
    while (pending.length > 0 && found.length <= MAX_FILES) {
        const { dir, depth } = pending.pop();
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.isDirectory() && depth < MAX_DEPTH) {
                pending.push({ dir: path.join(dir, entry.name), depth: depth + 1 });
            } else if (entry.isFile() && entry.name.endsWith(".md") && !entry.name.startsWith("_")) {
                found.push(path.relative(root, path.join(dir, entry.name)).split(path.sep).join("/"));
            }
        }
    }
    return found.sort();
}

// Emplacement autorisé : articles/F.md, cours/F.md ou forums/<forum>/<sujet>/F.md.
function checkLocation(rel) {
    const parts = rel.split("/");
    const [section] = parts;
    const expected = section === "forums" ? 4 : 2;
    if (!SECTIONS.includes(section) || parts.length !== expected) {
        return ["emplacement non autorisé (attendu : articles/, cours/ ou forums/<forum>/<sujet>/)"];
    }
    return parts.slice(1, -1).filter((name) => !KEBAB.test(name)).map((name) => `nom de dossier non kebab-case : ${name}`);
}

function checkText(data, key, max) {
    const value = data[key];
    if (typeof value !== "string" || value.trim() === "") {
        return [`champ « ${key} » manquant ou vide`];
    }
    return value.length > max ? [`champ « ${key} » trop long (${max} caractères maximum)`] : [];
}

function checkTags(tags) {
    if (!Array.isArray(tags)) {
        return ["champ « tags » manquant (liste attendue, ex. [git, debutant])"];
    }
    return tags.filter((tag) => typeof tag !== "string" || !KEBAB.test(tag)).map((tag) => `tag invalide : « ${tag} » (kebab-case attendu)`);
}

function checkDifficulty(section, data) {
    const has = Object.hasOwn(data, "difficulty");
    if (section !== "cours") {
        return has ? ["« difficulty » est réservé aux cours"] : [];
    }
    const value = data.difficulty;
    return Number.isInteger(value) && value >= 1 && value <= 3 ? [] : ["« difficulty » doit être un entier de 1 à 3 pour un cours"];
}

function checkVotes(data) {
    if (!Object.hasOwn(data, "votes")) {
        return [];
    }
    return Number.isInteger(data.votes) && Math.abs(data.votes) <= 100000 ? [] : ["« votes » doit être un entier"];
}

function checkHeader(rel, data) {
    const nameMatch = FILE_NAME.exec(path.posix.basename(rel));
    const errors = [
        ...checkText(data, "title", 120),
        ...checkText(data, "author", 80),
        ...checkTags(data.tags),
        ...checkDifficulty(rel.split("/")[0], data),
        ...checkVotes(data)
    ];
    if (!nameMatch) {
        errors.push("nom de fichier invalide (attendu : AAAA-MM-JJ-titre-en-kebab-case.md)");
    }
    if (typeof data.date !== "string" || !isRealDate(data.date)) {
        errors.push("champ « date » absent ou invalide (AAAA-MM-JJ)");
    } else if (nameMatch && nameMatch[1] !== data.date) {
        errors.push("la date du nom de fichier diffère de celle de l'en-tête");
    }
    return errors;
}

// Valide une contribution. Retourne { errors, data, body } ; ne lève jamais pour un contenu invalide.
function validateFile(rel, text) {
    if (typeof rel !== "string" || typeof text !== "string") {
        throw new TypeError("validateFile(rel, text) attend deux chaînes");
    }
    const errors = checkLocation(rel);
    if (Buffer.byteLength(text, "utf8") > MAX_BYTES) {
        errors.push(`fichier trop volumineux (${MAX_BYTES / 1024} Ko maximum)`);
    }
    let parsed = { data: {}, body: "" };
    try {
        parsed = parseFrontmatter(text);
    } catch (error) {
        return { errors: [...errors, error.message], data: {}, body: "" };
    }
    errors.push(...checkHeader(rel, parsed.data));
    if (parsed.body === "") {
        errors.push("le corps du contenu est vide");
    }
    return { errors, data: parsed.data, body: parsed.body };
}

// Détecte les doublons de titre dans une même rubrique (ou un même sujet de forum).
function findDuplicates(items) {
    const seen = new Map();
    const errors = [];
    for (const item of items) {
        const key = `${item.rel.split("/").slice(0, -1).join("/")}|${String(item.data.title).trim().toLowerCase()}`;
        if (seen.has(key)) {
            errors.push({ rel: item.rel, message: `titre en double avec ${seen.get(key)}` });
        } else {
            seen.set(key, item.rel);
        }
    }
    return errors;
}

// Charge tout le dossier. Retourne { items, errors: [{rel, message}] }.
function loadContent(root) {
    const items = [];
    const errors = [];
    for (const rel of listMarkdown(root)) {
        const result = validateFile(rel, fs.readFileSync(path.join(root, rel), "utf8"));
        result.errors.forEach((message) => errors.push({ rel, message }));
        items.push({ rel, data: result.data, body: result.body });
    }
    errors.push(...findDuplicates(items.filter((item) => item.data.title)));
    return { items, errors };
}

module.exports = { listMarkdown, validateFile, findDuplicates, loadContent, isRealDate, KEBAB };
