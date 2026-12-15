"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { parseFrontmatter } = require("../../scripts/frontmatter");

test("lit titre, liste, entier et commentaire de fin de ligne", () => {
    const { data, body } = parseFrontmatter("---\ntitle: \"A # B\"\ntags: [git, debutant] # note\ndifficulty: 2\n---\n\nCorps\n");
    assert.equal(data.title, "A # B");
    assert.deepEqual(data.tags, ["git", "debutant"]);
    assert.equal(data.difficulty, 2);
    assert.equal(body, "Corps");
});

test("accepte les fins de ligne Windows et une liste vide", () => {
    const { data } = parseFrontmatter("---\r\ntitle: X\r\ntags: []\r\n---\r\nTexte");
    assert.deepEqual(data.tags, []);
});

test("refuse un en-tête absent, non terminé ou mal formé", () => {
    assert.throws(() => parseFrontmatter("pas d'en-tête"), /en-tête absent/);
    assert.throws(() => parseFrontmatter("---\ntitle: X\n"), /non terminé/);
    assert.throws(() => parseFrontmatter("---\nn'importe quoi\n---\n"), /invalide/);
});

test("refuse une entrée qui n'est pas du texte", () => {
    assert.throws(() => parseFrontmatter(42), TypeError);
});

test("n'exécute rien : une valeur ressemblant à du code reste du texte", () => {
    const { data } = parseFrontmatter("---\ntitle: \"!!js/function 'function(){}'\"\n---\nx");
    assert.equal(typeof data.title, "string");
});
