"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { build, orderMessages } = require("../../scripts/build");
const { esc, renderMarkdown, colorClass, stars } = require("../../scripts/render");

function tmp() {
    return fs.mkdtempSync(path.join(os.tmpdir(), "pas-"));
}

function writeContent(root, rel, text) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
}

const ok = (title, extra = "", body = "Texte") => `---\ntitle: "${title}"\nauthor: "A"\ndate: 2026-12-02\ntags: [x]\n${extra}---\n${body}\n`;

test("esc échappe les cinq caractères dangereux", () => {
    assert.equal(esc("<a href=\"x\">'&"), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
});

test("le HTML brut du Markdown est échappé, javascript: refusé", () => {
    const html = renderMarkdown("<script>alert(1)</script>\n\n[x](javascript:alert(1))");
    assert.ok(!html.includes("<script>"));
    assert.ok(!html.includes("href=\"javascript:"));
});

test("colorClass est stable ; stars borne le rendu", () => {
    assert.equal(colorClass(["git"]), colorClass(["git"]));
    assert.match(colorClass([]), /^c[1-5]$/);
    assert.match(stars(2), /2 sur 3/);
});

test("orderMessages : message d'origine puis réponses par votes décroissants", () => {
    const m = (rel, votes) => ({ rel, data: { votes } });
    const { original, replies } = orderMessages([m("f/s/2026-12-03-b.md", 1), m("f/s/2026-12-01-a.md", 0), m("f/s/2026-12-02-c.md", 9)]);
    assert.equal(original.rel, "f/s/2026-12-01-a.md");
    assert.deepEqual(replies.map((r) => r.data.votes), [9, 1]);
});

test("build produit toutes les pages et des liens relatifs", () => {
    const content = tmp();
    const out = tmp();
    writeContent(content, "cours/2026-12-02-un.md", ok("Un", "difficulty: 1\n"));
    writeContent(content, "articles/2026-12-02-deux.md", ok("Deux"));
    writeContent(content, "forums/aide/sujet/2026-12-02-q.md", ok("Question"));
    writeContent(content, "cours/_modele.md", "ignoré");
    assert.equal(build({ contentDir: content, outDir: out }).pages, 3);
    for (const file of ["index.html", "style.css", "cours/index.html", "cours/2026-12-02-un/index.html", "articles/index.html", "forums/aide/index.html", "forums/aide/sujet/index.html"]) {
        assert.ok(fs.existsSync(path.join(out, file)), `manquant : ${file}`);
    }
    assert.ok(!/href="\//.test(fs.readFileSync(path.join(out, "cours/index.html"), "utf8")), "aucun lien absolu (chemin de base Pages)");
});

test("build échappe un titre malveillant et refuse un contenu invalide", () => {
    const content = tmp();
    const out = tmp();
    writeContent(content, "articles/2026-12-02-x.md", ok("<img src=x onerror=alert(1)>"));
    build({ contentDir: content, outDir: out });
    assert.ok(!fs.readFileSync(path.join(out, "articles/index.html"), "utf8").includes("<img src=x"));
    writeContent(content, "articles/mauvais.md", "pas d'en-tête");
    assert.throws(() => build({ contentDir: content, outDir: out }), /contributions invalides/);
});

test("build refuse d'effacer la racine du dépôt ou un dossier hors dépôt", () => {
    assert.throws(() => build({ outDir: path.resolve(__dirname, "..", "..") }), /refusé/);
    assert.throws(() => build({ outDir: path.parse(process.cwd()).root }), /refusé/);
});
