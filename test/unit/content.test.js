"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { validateFile, findDuplicates, isRealDate } = require("../../scripts/content");

const header = (extra = "") => `---\ntitle: "Titre"\nauthor: "Moi"\ndate: 2026-12-02\ntags: [git]\n${extra}---\n\nCorps\n`;
const FILE = "2026-12-02-titre.md";

test("un cours valide ne produit aucune erreur", () => {
    assert.deepEqual(validateFile(`cours/${FILE}`, header("difficulty: 3\n")).errors, []);
});

test("un article et un message de forum valides", () => {
    assert.deepEqual(validateFile(`articles/${FILE}`, header()).errors, []);
    assert.deepEqual(validateFile(`forums/aide/sujet-un/${FILE}`, header("votes: 3\n")).errors, []);
});

test("difficulté : obligatoire et bornée pour un cours, interdite ailleurs", () => {
    assert.match(validateFile(`cours/${FILE}`, header()).errors.join(), /difficulty/);
    assert.match(validateFile(`cours/${FILE}`, header("difficulty: 4\n")).errors.join(), /1 à 3/);
    assert.match(validateFile(`articles/${FILE}`, header("difficulty: 1\n")).errors.join(), /réservé aux cours/);
});

test("emplacement et nom de fichier invalides", () => {
    assert.match(validateFile(`autre/${FILE}`, header()).errors.join(), /emplacement/);
    assert.match(validateFile("forums/aide/2026-12-02-titre.md", header()).errors.join(), /emplacement/);
    assert.match(validateFile("articles/Titre.md", header()).errors.join(), /nom de fichier/);
    assert.match(validateFile("articles/2026-12-03-titre.md", header()).errors.join(), /date du nom/);
});

test("champs manquants, date impossible, tags invalides, corps vide", () => {
    assert.match(validateFile(`articles/${FILE}`, "---\ndate: 2026-02-30\ntags: [Pas Kebab]\n---\n").errors.join(), /title/);
    const errors = validateFile(`articles/${FILE}`, "---\ndate: 2026-02-30\ntags: [Pas Kebab]\n---\n").errors.join();
    assert.match(errors, /date/);
    assert.match(errors, /tag invalide/);
    assert.match(errors, /corps/);
});

test("fichier trop volumineux ou sans en-tête", () => {
    assert.match(validateFile(`articles/${FILE}`, header() + "x".repeat(60 * 1024)).errors.join(), /volumineux/);
    assert.match(validateFile(`articles/${FILE}`, "juste du texte").errors.join(), /en-tête absent/);
});

test("validateFile contrôle le type de ses arguments", () => {
    assert.throws(() => validateFile(1, "x"), TypeError);
});

test("isRealDate et doublons de titre", () => {
    assert.equal(isRealDate("2026-02-28"), true);
    assert.equal(isRealDate("2026-02-30"), false);
    const items = [{ rel: "cours/a.md", data: { title: "Git" } }, { rel: "cours/b.md", data: { title: " git " } }, { rel: "articles/c.md", data: { title: "Git" } }];
    assert.equal(findDuplicates(items).length, 1);
});
