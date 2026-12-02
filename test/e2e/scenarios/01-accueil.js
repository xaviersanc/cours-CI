"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { ROOT } = require("../harness");

// Test de fumée : la page d'accueil se charge sans erreur JS. Cible la maquette ; ignoré si elle est absente.
module.exports = {
    title: "Page d'accueil",
    skip: () => !fs.existsSync(path.join(ROOT, "mockup", "index.html")),
    async run({ page, baseUrl, expect, step, shot }) {
        await step("chargement de /mockup/", async () => {
            const response = await page.goto(`${baseUrl}/mockup/`);
            expect(response && response.ok(), "la page d'accueil doit répondre 200");
        });
        await step("titre non vide", async () => {
            expect((await page.title()).length > 0, "le <title> est vide");
        });
        await shot("accueil", "Page d'accueil");
    }
};
