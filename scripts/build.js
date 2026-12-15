"use strict";

// Générateur du site statique : `npm run build` lit content/ et écrit dist/. Aucune contribution n'est exécutée.
// Tous les liens sont relatifs : le site fonctionne sous n'importe quel chemin de base (GitHub Pages : /<dépôt>/).

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { loadContent } = require("./content");
const { esc, renderMarkdown, stars, reportLink, layout, card, emptyState, colorClass } = require("./render");

const ROOT = path.resolve(__dirname, "..");
const byDateDesc = (a, b) => (a.data.date < b.data.date ? 1 : a.data.date > b.data.date ? -1 : a.rel.localeCompare(b.rel));
const slugOf = (rel) => path.posix.basename(rel, ".md");

function writePage(outDir, relPath, html) {
    const file = path.join(outDir, relPath);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
}

// Refuse d'effacer la racine du dépôt, le dossier de contenu ou un chemin hors du dépôt (sécurité du « clean »).
function safeClean(outDir) {
    const inside = outDir.startsWith(ROOT + path.sep) || outDir.startsWith(path.resolve(os.tmpdir()) + path.sep);
    if (!inside || outDir === ROOT || path.basename(outDir) === "content") {
        throw new Error(`dossier de sortie refusé : ${outDir}`);
    }
    fs.rmSync(outDir, { recursive: true, force: true });
    fs.mkdirSync(outDir, { recursive: true });
}

// Regroupe les contenus : articles, cours, et forums { forum: { sujet: [messages] } }.
function groupContent(items) {
    const groups = { articles: [], cours: [], forums: {} };
    for (const item of items) {
        const [section, forum, topic] = item.rel.split("/");
        if (section === "forums") {
            groups.forums[forum] ??= {};
            (groups.forums[forum][topic] ??= []).push(item);
        } else {
            groups[section].push(item);
        }
    }
    groups.articles.sort(byDateDesc);
    groups.cours.sort(byDateDesc);
    return groups;
}

function articlePage(item, nav, section) {
    const { data } = item;
    const content = `<a class="btn back" href="../">&larr; Retour</a>
        <article class="reading">
            <div class="thumb ${colorClass(data.tags)}" aria-hidden="true"></div>
            <h1>${esc(data.title)}</h1>
            ${data.difficulty ? stars(data.difficulty) : ""}
            <div class="by">${esc(data.author)} - ${esc(data.date)} ${(data.tags || []).map((tag) => `<span class="tag">${esc(tag)}</span>`).join(" ")}</div>
            ${renderMarkdown(item.body)}
            <p class="report">${reportLink(item.rel)}</p>
        </article>`;
    return layout({ title: data.title, depth: 2, nav: { ...nav, active: section }, header: `<strong># ${esc(section)}</strong>`, content });
}

function listPage(section, items, nav) {
    const cards = items.map((item) => card(item, `${slugOf(item.rel)}/`)).join("");
    const content = items.length > 0 ? `<div class="grid">${cards}</div>` : emptyState("Aucun contenu pour l'instant. Soyez le premier à contribuer !");
    const header = `<div><strong># ${esc(section)}</strong> <span class="sub">${items.length} contenu(s)</span></div>`;
    return layout({ title: section, depth: 1, nav: { ...nav, active: section }, header, content });
}

function homePage(groups, nav) {
    const latest = [...groups.cours.map((item) => ({ item, dir: "cours" })), ...groups.articles.map((item) => ({ item, dir: "articles" }))]
        .sort((a, b) => byDateDesc(a.item, b.item)).slice(0, 6);
    const cards = latest.map(({ item, dir }) => card(item, `${dir}/${slugOf(item.rel)}/`)).join("");
    const content = `<p class="lead">Site communautaire de cours, d'articles et de forums d'entraide pour apprendre à programmer. Tout le contenu est écrit par la communauté via des pull requests.</p>
        <h2>Derniers contenus</h2>
        ${latest.length > 0 ? `<div class="grid">${cards}</div>` : emptyState("Aucun contenu pour l'instant.")}`;
    return layout({ title: "Accueil", depth: 0, nav: { ...nav, active: "" }, header: "<strong>Pull&amp;Share</strong>", content });
}

function orderMessages(messages) {
    const sorted = [...messages].sort((a, b) => a.rel.localeCompare(b.rel));
    const [original, ...replies] = sorted;
    replies.sort((a, b) => (b.data.votes || 0) - (a.data.votes || 0) || a.rel.localeCompare(b.rel));
    return { original, replies };
}

function message(item, extra = "") {
    const { data } = item;
    return `<div class="msg"><div class="avatar small ${colorClass(data.tags)}" aria-hidden="true">${esc(String(data.author).slice(0, 2).toUpperCase())}</div>
        <div class="msg-body"><div class="meta"><span class="author">${esc(data.author)}</span><span class="time">${esc(data.date)}</span>${extra}
        <span class="votes-count">${Number(data.votes || 0)} vote(s)</span></div>${renderMarkdown(item.body)}</div></div>`;
}

function topicPage(forum, topic, messages, nav) {
    const { original, replies } = orderMessages(messages);
    const top = replies.length > 0 && (replies[0].data.votes || 0) > 0 ? replies[0] : null;
    const thread = replies.map((reply) => message(reply, reply === top ? " <span class=\"tag top\">Top answer</span>" : "")).join("");
    const content = `<a class="btn back" href="../">&larr; ${esc(forum)}</a>
        <section class="post op"><h2>${esc(original.data.title)}</h2>${message(original)}</section>
        <h3 class="replies-title">${replies.length} réponse(s)</h3>
        <div class="thread">${thread}</div>
        <p class="report">${reportLink(original.rel)}</p>`;
    return layout({ title: original.data.title, depth: 3, nav: { ...nav, active: `forum:${forum}` }, header: `<strong># ${esc(forum)}</strong>`, content });
}

function forumPage(forum, topics, nav) {
    const rows = Object.entries(topics).map(([topic, messages]) => ({ topic, ...orderMessages(messages) }))
        .sort((a, b) => byDateDesc(a.original, b.original))
        .map(({ topic, original, replies }) => `<div class="post"><div class="post-body"><h3><a href="${esc(topic)}/">${esc(original.data.title)}</a></h3>
            <div class="by">${esc(original.data.author)} - ${esc(original.data.date)} - ${replies.length} réponse(s)</div></div></div>`).join("");
    const header = `<div><strong># ${esc(forum)}</strong> <span class="sub">${Object.keys(topics).length} sujet(s)</span></div>`;
    return layout({ title: forum, depth: 2, nav: { ...nav, active: `forum:${forum}` }, header, content: `<div class="posts">${rows}</div>` });
}

function writeSite(groups, outDir) {
    const nav = { forums: Object.keys(groups.forums).sort() };
    writePage(outDir, "index.html", homePage(groups, nav));
    for (const section of ["articles", "cours"]) {
        writePage(outDir, `${section}/index.html`, listPage(section, groups[section], nav));
        groups[section].forEach((item) => writePage(outDir, `${section}/${slugOf(item.rel)}/index.html`, articlePage(item, nav, section)));
    }
    for (const [forum, topics] of Object.entries(groups.forums)) {
        writePage(outDir, `forums/${forum}/index.html`, forumPage(forum, topics, nav));
        for (const [topic, messages] of Object.entries(topics)) {
            writePage(outDir, `forums/${forum}/${topic}/index.html`, topicPage(forum, topic, messages, nav));
        }
    }
}

function copyStyles(outDir) {
    const base = fs.readFileSync(path.join(ROOT, "mockup", "style.css"), "utf8");
    const extra = fs.readFileSync(path.join(ROOT, "site", "extra.css"), "utf8");
    fs.writeFileSync(path.join(outDir, "style.css"), `${base}\n${extra}`);
}

// Génère le site. Lève une Error listant les contributions invalides (aucune page n'est alors publiée).
function build({ contentDir = path.join(ROOT, "content"), outDir = path.join(ROOT, "dist") } = {}) {
    const { items, errors } = loadContent(path.resolve(contentDir));
    if (errors.length > 0) {
        throw new Error(`contributions invalides :\n${errors.map((e) => `  - content/${e.rel} : ${e.message}`).join("\n")}`);
    }
    const target = path.resolve(outDir);
    safeClean(target);
    writeSite(groupContent(items), target);
    copyStyles(target);
    return { pages: items.length, outDir: target };
}

if (require.main === module) {
    try {
        const result = build();
        console.log(`Site généré dans ${path.relative(ROOT, result.outDir)}/ à partir de ${result.pages} contenu(s).`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = { build, groupContent, orderMessages };
