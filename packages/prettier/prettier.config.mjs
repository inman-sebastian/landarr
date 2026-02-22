/** @typedef  {import("prettier").Config} PrettierConfig */

/** @type {PrettierConfig} */
export default {
    tabWidth: 4,
    useTabs: false,
    singleQuote: false,
    trailingComma: "none",
    printWidth: 120,
    arrowParens: "always",
    bracketSpacing: true,
    semi: true,
    singleAttributePerLine: true,
    quoteProps: "as-needed",
    endOfLine: "lf",
    htmlWhitespaceSensitivity: "css",
    plugins: [
        "prettier-plugin-organize-imports",
        "prettier-plugin-tailwindcss"
    ],
    overrides: [
        {
            files: ["*.yaml", "*.yml"],
            options: {
                tabWidth: 2
            }
        }
    ]
}
