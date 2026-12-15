"use strict";
const globals = require("globals");

const common = {
    "no-undef": "error",
    "no-empty": "error",
    "no-eval": "error",
    "no-implied-eval": "error",
    "no-new-func": "error",
    "no-var": "error",
    "prefer-const": "error",
    "no-unused-vars": ["error", { args: "none", caughtErrors: "none", ignoreRestSiblings: true }]
};

module.exports = [
    { linterOptions: { reportUnusedDisableDirectives: "error" } },
    { ignores: ["node_modules/**", "Doc/**", "test-results/**", "coverage/**", "dist/**"] },
    {
        // Règles de CLAUDE.md (NASA « Power of 10 » adaptées).
        files: ["**/*.js"],
        languageOptions: { ecmaVersion: 2022, sourceType: "commonjs", globals: { ...globals.node, ...globals.browser } },
        rules: {
            ...common,
            "strict": ["error", "global"],
            "complexity": ["error", 15],
            "max-lines-per-function": ["error", { max: 60, skipBlankLines: true, skipComments: true }],
            "max-depth": ["error", 4],
            "max-params": ["error", 5],
            "max-lines": ["error", { max: 1000, skipBlankLines: true, skipComments: true }]
        }
    }
];
