"use strict";

const path = require("node:path");
const { ROOT } = require("../harness");
const { build } = require("../../../scripts/build");

// Parcours lecteur sur le site généré depuis content/ : accueil, liste de cours, lecture, forum et réponses triées.
module.exports = {
    title: "Site généré : parcours lecteur",
    async run({ page, baseUrl, expect, step, shot }) {
        const outDir = path.join(ROOT, "test-results", "site");
        build({ outDir });
        const root = `${baseUrl}/test-results/site/`;

        await step("l'accueil liste les derniers contenus", async () => {
            expect((await page.goto(root)).ok(), "accueil en erreur");
            expect(await page.locator(".card").count() >= 1, "aucune carte sur l'accueil");
        });
        await step("la rubrique Cours affiche les étoiles et ouvre un cours", async () => {
            await page.click(".channels a:has-text('# cours')");
            expect(await page.locator(".stars").count() >= 1, "pas d'étoiles de difficulté");
            await page.locator(".card h3 a").first().click();
            expect((await page.locator("h1").innerText()).length > 0, "titre du cours vide");
            await shot("cours");
        });
        await step("le forum affiche le sujet puis les réponses, la mieux notée en premier", async () => {
            await page.click(".channels a:has-text('# help-beginners')");
            await page.locator(".post h3 a").first().click();
            expect(await page.locator(".tag.top").count() === 1, "une seule étiquette Top answer attendue");
            const first = await page.locator(".thread .msg").first().innerText();
            expect(first.includes("Top answer"), "la réponse la mieux notée doit être en premier");
            await shot("forum");
        });
    }
};
