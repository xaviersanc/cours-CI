"use strict";

// Navigation de la maquette (une seule page, vues ciblées par ancre) : grilles à 3 colonnes, forum, conversation avec votes.
const GRIDS = ["cours", "articles"];

module.exports = {
    title: "Navigation Cours, Articles, forums, conversation",
    async run({ page, baseUrl, expect, step, shot }) {
        await page.goto(`${baseUrl}/mockup/index.html`);

        for (const id of GRIDS) {
            await step(`grille ${id}`, async () => {
                await page.locator(`.channels a[href="#${id}"]`).click();
                expect(await page.locator(`#${id}`).isVisible(), `la vue ${id} doit être visible`);
                const columns = await page.locator(`#${id} .grid`).evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length);
                expect(columns === 3, `grille attendue sur 3 colonnes, obtenu ${columns}`);
                expect((await page.locator(`#${id} .card`).count()) >= 3, "au moins 3 cartes attendues");
            });
            await shot(id, `Vue ${id}`);
        }

        await step("forum sans préfixe r/", async () => {
            await page.locator('.channels a[href="#f-help-beginners"]').click();
            expect(await page.locator("#f-help-beginners").isVisible(), "la vue forum doit être visible");
            expect(!/\br\//.test(await page.locator(".channels").innerText()), "aucun préfixe r/ attendu dans les canaux");
        });
        await shot("forum", "Forum help-beginners");

        await step("conversation avec votes", async () => {
            await page.locator('#f-help-beginners .post h3 a').first().click();
            expect(await page.locator("#t-help-beginners-0").isVisible(), "la conversation doit être visible");
            expect((await page.locator("#t-help-beginners-0 .msg").count()) >= 1, "au moins une réponse attendue");
            expect((await page.locator("#t-help-beginners-0 .votes").count()) >= 2, "votes attendus sur le message et les réponses");
            expect((await page.locator('.channels a[data-nav="help-beginners"]').evaluate((el) => getComputedStyle(el).borderTopColor)) !== "rgba(0, 0, 0, 0)", "le canal du forum reste actif");
        });
        await shot("conversation", "Conversation avec votes");

        await step("plein écran sans cadre de fenêtre", async () => {
            expect((await page.locator(".titlebar, .menubar, .statusbar").count()) === 0, "aucun cadre de fenêtre attendu");
        });
    }
};
