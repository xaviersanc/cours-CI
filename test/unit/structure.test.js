"use strict";

// Vérifie les livrables structurels exigés par l'atelier 1 (README, skills/ en kebab-case).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..", "..");
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const README_SECTIONS = ["Concept", "Crédits", "Maquette", "Processus de contribution", "Modération"];

function skillDirs() {
    const dir = path.join(ROOT, "skills");
    return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
}

test("README contient les rubriques exigées", () => {
    const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
    for (const section of README_SECTIONS) {
        assert.match(readme, new RegExp(`^## ${section}`, "m"), `rubrique manquante : ${section}`);
    }
});

test("skills/ compte au moins deux skills nommées en kebab-case", () => {
    const names = skillDirs();
    assert.ok(names.length >= 2, "au moins deux skills (contribution et modération)");
    for (const name of names) {
        assert.match(name, KEBAB, `nom non kebab-case : ${name}`);
    }
});

test("chaque skill contient un skill.md", () => {
    for (const name of skillDirs()) {
        assert.ok(fs.existsSync(path.join(ROOT, "skills", name, "skill.md")), `skill.md absent dans ${name}`);
    }
});

test(".gitignore exclut les secrets", () => {
    const ignore = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8");
    assert.match(ignore, /^\.env$/m);
    assert.match(ignore, /^node_modules\/$/m);
});

// Livrables de l'atelier 2 : génération, déploiement Pages, pré-traitements.
const readRepo = (...parts) => fs.readFileSync(path.join(ROOT, ...parts), "utf8");

test("atelier 2 : le workflow génère le site et le déploie sur GitHub Pages", () => {
    const workflow = readRepo(".github", "workflows", "ci-cd.yaml");
    for (const needle of ["npm run build", "actions/upload-pages-artifact", "actions/deploy-pages", "pages: write", "check:content"]) {
        assert.ok(workflow.includes(needle), `ci-cd.yaml doit contenir ${needle}`);
    }
});

test("atelier 2 : pré-traitements en place (CODEOWNERS, labeler, signalement)", () => {
    for (const file of [".github/CODEOWNERS", ".github/labeler.yml", ".github/workflows/labeler.yml", ".github/ISSUE_TEMPLATE/signaler-un-contenu.yml"]) {
        assert.ok(fs.existsSync(path.join(ROOT, file)), `fichier manquant : ${file}`);
    }
});

test("atelier 2 : le README documente la génération et les pré-traitements non retenus", () => {
    const readme = readRepo("README.md");
    for (const section of ["Génération du site", "Pré-traitement des contributions"]) {
        assert.match(readme, new RegExp(`^## ${section}`, "m"), `rubrique manquante : ${section}`);
    }
});
