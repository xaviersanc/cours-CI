"use strict";

// Contrôle des contributions : `npm run check:content [-- <dossier>]`. Sortie 0 si tout est valide, 1 sinon.
// Utilisé par la CI sur chaque pull request. Aucun contenu n'est exécuté.

const path = require("node:path");
const { loadContent } = require("./content");

function main(argv) {
    const root = path.resolve(argv[0] || path.join(__dirname, "..", "content"));
    const { items, errors } = loadContent(root);
    for (const { rel, message } of errors) {
        console.error(`ERREUR content/${rel} : ${message}`);
        if (process.env.GITHUB_ACTIONS) {
            console.error(`::error file=content/${rel}::${message}`);
        }
    }
    console.log(`${items.length} contenu(s) vérifié(s), ${errors.length} erreur(s).`);
    return errors.length === 0 ? 0 : 1;
}

if (require.main === module) {
    process.exitCode = main(process.argv.slice(2));
}

module.exports = { main };
