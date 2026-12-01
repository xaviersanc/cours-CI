"use strict";

// Lanceur des tests d'intégration Chromium : `npm run test:e2e [-- --only=01-accueil] [--headed]`.
// Résultats : test-results/e2e/ (captures). Sortie : 0 tout passe, 1 au moins un défaut, 2 plantage.

const fs = require("node:fs");
const path = require("node:path");
const { OUT, startRun, openSession } = require("./harness");

const SCENARIO_DIR = path.join(__dirname, "scenarios");

function parseArgs(argv) {
    const only = argv.find((arg) => arg.startsWith("--only="));
    if (argv.includes("--headed")) {
        process.env.E2E_HEADED = "1";
    }
    return only ? only.slice(7).split(",").filter(Boolean) : [];
}

function loadScenarios(only) {
    const files = fs.readdirSync(SCENARIO_DIR).filter((file) => file.endsWith(".js")).sort();
    const all = files.map((file) => ({ id: file.replace(/\.js$/, ""), ...require(path.join(SCENARIO_DIR, file)) }));
    const unknown = only.filter((id) => !all.some((scenario) => scenario.id === id));
    if (unknown.length > 0) {
        throw new Error(`scénario inconnu : ${unknown.join(", ")}`);
    }
    return only.length > 0 ? all.filter((scenario) => only.includes(scenario.id)) : all;
}

function makeTools(scenario, session, result) {
    fs.mkdirSync(path.join(OUT, scenario.id), { recursive: true });
    return {
        ...session,
        expect(condition, message) {
            if (!condition) {
                throw new Error(message);
            }
        },
        async step(name, fn) {
            const entry = { name, status: "ok" };
            result.steps.push(entry);
            try {
                await fn();
            } catch (error) {
                entry.status = "echec";
                entry.error = String(error?.message || error).slice(0, 500);
            }
        },
        async shot(name) {
            await session.page.screenshot({ path: path.join(OUT, scenario.id, `${name.replace(/[^a-z0-9_-]/gi, "_")}.png`) });
        }
    };
}

async function runScenario(run, scenario) {
    const result = { id: scenario.id, steps: [], errors: [], status: "ok" };
    const session = await openSession(run);
    try {
        await scenario.run(makeTools(scenario, session, result));
    } catch (error) {
        result.steps.push({ name: "scénario", status: "echec", error: String(error?.stack || error).slice(0, 800) });
    }
    result.errors = session.errors;
    await session.close();
    result.status = result.steps.some((step) => step.status !== "ok") || result.errors.length > 0 ? "echec" : "ok";
    console.log(`${result.status === "ok" ? "OK    " : "ECHEC "} ${scenario.id}`);
    result.steps.filter((step) => step.status !== "ok").forEach((step) => console.log(`       - ${step.name} : ${step.error}`));
    result.errors.forEach((error) => console.log(`       - [${error.kind}] ${error.text.slice(0, 200)}`));
    return result;
}

async function main() {
    const scenarios = loadScenarios(parseArgs(process.argv.slice(2)));
    const run = await startRun();
    const results = [];
    try {
        for (const scenario of scenarios) {
            if (scenario.skip && scenario.skip()) {
                console.log(`IGNORE ${scenario.id} (prérequis absent)`);
                continue;
            }
            results.push(await runScenario(run, scenario));
        }
    } finally {
        await run.stop();
    }
    const failed = results.filter((result) => result.status !== "ok").length;
    console.log(`\n${results.length - failed}/${results.length} scénario(s) réussi(s)`);
    process.exitCode = failed > 0 ? 1 : 0;
}

main().then(() => process.exit(process.exitCode || 0), (error) => {
    console.error(error);
    process.exit(2);
});
