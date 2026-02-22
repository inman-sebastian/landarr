import { execSync } from "child_process";
import { toKebabCase } from "@landarr/common";

/**
 * The plop file for the project.
 * @param {import("plop").NodePlopAPI} plop 
 */
export default function (plop) {
    const authorName = execSync("git config user.name").toString().trim();
    const authorEmail = execSync("git config user.email").toString().trim();

    plop.setActionType("install_dependencies", (_, config) => {
        execSync(`bun install`, { cwd: config.inDir, stdio: "inherit" });
    });

    plop.setGenerator("integration", {
        description: "Create a new integration",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "What is the name of the integration?",
                transformer: toKebabCase
            },
            {
                type: "input",
                name: "authorName",
                message: "What is the name of the author?",
                default: authorName
            },
            {
                type: "input",
                name: "authorEmail",
                message: "What is the email of the author?",
                default: authorEmail
            }
        ],
        actions: [
            {
                type: "add",
                path: "plugins/integrations/{{name}}/package.json",
                templateFile: "generators/templates/integration/package.json.hbs"
            },
            {
                type: "add",
                path: "plugins/integrations/{{name}}/tsconfig.json",
                templateFile: "generators/templates/integration/tsconfig.json.hbs"
            },
            {
                type: "add",
                path: "plugins/integrations/{{name}}/src/{{name}}-integration.ts",
                templateFile: "generators/templates/integration/src/integration.ts.hbs"
            },
            {
                type: "install_dependencies"
            }
        ]
    });

    plop.setGenerator("theme", {
        description: "Create a new theme",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "What is the name of the theme?",
                transformer: toKebabCase
            }
        ],
        actions: [
            {
                type: "add",
                path: "plugins/themes/{{name}}/package.json",
                templateFile: "generators/templates/theme/package.json.hbs"
            },
            {
                type: "add",
                path: "plugins/themes/{{name}}/tsconfig.json",
                templateFile: "generators/templates/theme/tsconfig.json.hbs"
            }
        ]
    });

    plop.setGenerator("widget", {
        description: "Create a new widget",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "What is the name of the widget?",
                transformer: toKebabCase
            }
        ],
        actions: [
            {
                type: "add",
                path: "plugins/widgets/{{name}}/package.json",
                templateFile: "generators/templates/widget/package.json.hbs"
            },
            {
                type: "add",
                path: "plugins/widgets/{{name}}/tsconfig.json",
                templateFile: "generators/templates/widget/tsconfig.json.hbs"
            }
        ]
    });
}
