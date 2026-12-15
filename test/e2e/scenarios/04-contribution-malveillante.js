"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { ROOT } = require("../harness");
const { build } = require("../../../scripts/build");

// Une contribution piégée (script, balise, lien javascript:) ne doit rien exécuter : le HTML est échappé.
module.exports = {
    title: "Contribution malveillante neutralisée",
    async run({ page, baseUrl, expect, step, shot }) {
        const contentDir = path.join(ROOT, "test-results", "xss-content");
        const outDir = path.join(ROOT, "test-results", "xss-site");
        fs.rmSync(contentDir, { recursive: true, force: true });
        fs.mkdirSync(path.join(contentDir, "articles"), { recursive: true });
        fs.writeFileSync(path.join(contentDir, "articles", "2026-12-02-piege.md"), [
            "---", "title: \"<script>window.__pwned = 1</script>\"", "author: \"<b>x</b>\"", "date: 2026-12-02", "tags: [piege]", "---",
            "<script>window.__pwned = 2</script>", "", "<img src=x onerror=\"window.__pwned = 3\">", "", "[clic](javascript:window.__pwned=4)", ""
        ].join("\n"));
        build({ contentDir, outDir });

        await step("la page se charge sans exécuter de script", async () => {
            await page.goto(`${baseUrl}/test-results/xss-site/articles/2026-12-02-piege/`);
            expect(await page.evaluate(() => window.__pwned) === undefined, "un script de la contribution s'est exécuté");
        });
        await step("le texte piégé est affiché tel quel et aucune balise injectée n'existe", async () => {
            expect(await page.locator("article script, article img").count() === 0, "balise injectée dans l'article");
            expect((await page.locator("h1").innerText()).includes("<script>"), "le titre doit s'afficher en texte");
            expect(await page.locator("article a[href^='javascript:']").count() === 0, "lien javascript: conservé");
            await shot("piege");
        });
    }
};
