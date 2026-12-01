"use strict";

// Socle des tests d'intégration : serveur statique local (127.0.0.1, port éphémère) + Chromium (Playwright).
// Navigateur : CHROMIUM_PATH (exécutable explicite), E2E_BROWSER=msedge|chrome, sinon Chromium de Playwright.

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.join(ROOT, "test-results", "e2e");
const TYPES = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon"
};

// Résout l'URL vers un fichier sous ROOT ; refuse toute sortie du dossier (traversée de chemin, OWASP A01).
function resolveFile(urlPath) {
    let decoded = "";
    try {
        decoded = decodeURIComponent(urlPath);
    } catch {
        return null; // encodage invalide : requête refusée
    }
    const file = path.resolve(ROOT, "." + decoded);
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
        return null;
    }
    return file;
}

function serveFile(request, response) {
    const url = new URL(request.url, "http://localhost");
    let file = resolveFile(url.pathname);
    if (!file) {
        response.writeHead(403).end();
        return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
        file = path.join(file, "index.html");
    }
    if (!fs.existsSync(file)) {
        response.writeHead(404).end("not found");
        return;
    }
    response.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
    fs.createReadStream(file).pipe(response);
}

function launchBrowser() {
    const headless = process.env.E2E_HEADED !== "1";
    if (process.env.CHROMIUM_PATH) {
        return chromium.launch({ headless, executablePath: process.env.CHROMIUM_PATH });
    }
    if (process.env.E2E_BROWSER) {
        return chromium.launch({ headless, channel: process.env.E2E_BROWSER });
    }
    return chromium.launch({ headless }).catch((error) => {
        if (!/Executable doesn't exist/.test(error.message)) {
            throw error;
        }
        console.log("Chromium de Playwright absent : repli sur Microsoft Edge (npx playwright install chromium pour l'installer).");
        return chromium.launch({ headless, channel: "msedge" });
    });
}

async function startRun() {
    const server = http.createServer(serveFile);
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const browser = await launchBrowser();
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    return { baseUrl, browser, stop: async () => { await browser.close(); server.close(); } };
}

// Session neuve par scénario ; errors collecte erreurs de page et messages console de niveau error.
async function openSession(run) {
    const context = await run.browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push({ kind: "pageerror", text: String(error.message) }));
    page.on("console", (message) => {
        if (message.type() === "error") {
            errors.push({ kind: "console", text: message.text() });
        }
    });
    return { page, baseUrl: run.baseUrl, errors, close: () => context.close() };
}

module.exports = { OUT, ROOT, startRun, openSession };
