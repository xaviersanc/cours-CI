"use strict";

// Analyse de l'en-tête d'une contribution. Volontairement minimale (clé: valeur, listes [a, b]) :
// aucun moteur YAML ou JavaScript n'est utilisé, donc aucun code d'une contribution n'est exécuté (OWASP A03/A08).

const MAX_HEADER_LINES = 20;

// Retire un commentaire de fin de ligne (« # … ») placé hors des guillemets.
function stripComment(value) {
    let quote = "";
    for (let index = 0; index < value.length; index += 1) {
        const char = value[index];
        if (quote) {
            quote = char === quote ? "" : quote;
        } else if (char === "\"" || char === "'") {
            quote = char;
        } else if (char === "#" && (index === 0 || /\s/.test(value[index - 1]))) {
            return value.slice(0, index).trim();
        }
    }
    return value.trim();
}

function unquote(text) {
    const match = /^(["'])(.*)\1$/.exec(text);
    return match ? match[2] : text;
}

function parseValue(raw) {
    const value = stripComment(raw);
    if (value.startsWith("[") && value.endsWith("]")) {
        const inner = value.slice(1, -1).trim();
        return inner === "" ? [] : inner.split(",").map((item) => unquote(item.trim()));
    }
    if (/^-?\d+$/.test(value)) {
        return Number(value);
    }
    return unquote(value);
}

// Découpe « --- en-tête --- corps ». Lève une Error explicite si l'en-tête est absent ou mal formé.
function parseFrontmatter(text) {
    if (typeof text !== "string") {
        throw new TypeError("le contenu doit être une chaîne de caractères");
    }
    const lines = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").split("\n");
    if (lines[0].trim() !== "---") {
        throw new Error("en-tête absent : le fichier doit commencer par une ligne « --- »");
    }
    const end = lines.slice(1, MAX_HEADER_LINES + 2).findIndex((line) => line.trim() === "---");
    if (end === -1) {
        throw new Error(`en-tête non terminé : ligne « --- » de fin introuvable dans les ${MAX_HEADER_LINES} premières lignes`);
    }
    const data = {};
    for (const line of lines.slice(1, end + 1)) {
        if (line.trim() === "" || line.trim().startsWith("#")) {
            continue;
        }
        const match = /^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/.exec(line);
        if (!match) {
            throw new Error(`ligne d'en-tête invalide : « ${line.slice(0, 60)} »`);
        }
        data[match[1]] = parseValue(match[2]);
    }
    return { data, body: lines.slice(end + 2).join("\n").trim() };
}

module.exports = { parseFrontmatter };
