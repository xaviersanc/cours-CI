"use strict";

// Gabarits HTML du site. Toute donnée issue d'une contribution passe par esc() ou par markdown-it (html: false).

const MarkdownIt = require("markdown-it");

const markdown = new MarkdownIt({ html: false, linkify: false, typographer: false });
const CSP = "default-src 'none'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'";
const REPO_URL = "https://github.com/xaviersanc/cours-CI";

function esc(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function renderMarkdown(body) {
    if (typeof body !== "string") {
        throw new TypeError("le corps Markdown doit être une chaîne");
    }
    return markdown.render(body);
}

// Couleur d'avatar stable (c1 à c5) selon le premier tag.
function colorClass(tags) {
    const seed = Array.isArray(tags) && tags.length > 0 ? String(tags[0]) : "x";
    let sum = 0;
    for (const char of seed) {
        sum += char.codePointAt(0);
    }
    return `c${(sum % 5) + 1}`;
}

function thumbLabel(data) {
    const source = Array.isArray(data.tags) && data.tags.length > 0 ? data.tags[0] : data.title;
    return String(source).slice(0, 4).toUpperCase();
}

function stars(level) {
    const full = "&#9733;".repeat(level);
    const off = "&#9733;".repeat(3 - level);
    return `<div class="stars" role="img" aria-label="Difficulté : ${level} sur 3">${full}<span class="off">${off}</span></div>`;
}

function reportLink(rel) {
    const query = new URLSearchParams({ template: "signaler-un-contenu.yml", contenu: `content/${rel}` });
    return `<a href="${esc(`${REPO_URL}/issues/new?${query}`)}" rel="noopener noreferrer">Signaler ce contenu</a>`;
}

function sidebar(nav, prefix) {
    const link = (href, label, key) => `<li><a href="${prefix}${href}"${nav.active === key ? " aria-current=\"page\"" : ""}># ${esc(label)}</a></li>`;
    const forums = nav.forums.map((forum) => link(`forums/${forum}/`, forum, `forum:${forum}`)).join("");
    return `<nav class="channels" aria-label="Rubriques">
        <div class="brand"><a href="${prefix}index.html">Pull&amp;Share</a></div>
        <h2>Contenus</h2>
        <ul>${link("articles/", "articles", "articles")}${link("cours/", "cours", "cours")}</ul>
        <h2>Forums</h2>
        <ul>${forums || "<li class=\"sub\">Aucun forum</li>"}</ul>
    </nav>`;
}

// Page complète. depth = profondeur du fichier sous dist/ (liens relatifs, donc indépendants du chemin de base de Pages).
function layout({ title, depth, nav, header, content }) {
    if (!Number.isInteger(depth) || depth < 0) {
        throw new RangeError("depth doit être un entier positif ou nul");
    }
    const prefix = "../".repeat(depth);
    return `<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="${CSP}">
    <title>${esc(title)} - Pull&amp;Share</title>
    <link rel="icon" href="data:,">
    <link rel="stylesheet" href="${prefix}style.css">
</head>
<body>
<div class="shell site">
    ${sidebar(nav, prefix)}
    <main class="main">
        <div class="chan-header">${header}</div>
        <div class="content">${content}</div>
    </main>
</div>
</body>
</html>
`;
}

function card(item, href) {
    const { data } = item;
    return `<article class="card">
        <div class="thumb ${colorClass(data.tags)}" aria-hidden="true">${esc(thumbLabel(data))}</div>
        <div class="body">
            <h3><a href="${esc(href)}">${esc(data.title)}</a></h3>
            ${data.difficulty ? stars(data.difficulty) : ""}
            <div class="by">${esc(data.author)} - ${esc(data.date)}</div>
        </div>
    </article>`;
}

function emptyState(text) {
    return `<p class="empty">${esc(text)}</p>`;
}

module.exports = { esc, renderMarkdown, colorClass, thumbLabel, stars, reportLink, layout, card, emptyState };
