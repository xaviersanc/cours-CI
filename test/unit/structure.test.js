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
