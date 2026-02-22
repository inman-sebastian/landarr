import { exec } from "child_process";
import { toKebabCase } from "@landarr/common";

/**
 * The plop file for the project.
 * @param {import("plop").NodePlopAPI} plop 
 */
export default function (plop) {
    plop.setWelcomeMessage("Welcome to the Landarr project!");

    plop.setActionType("install_dependencies", (answers, config) => {
        if (!answers.installDependencies) {
            return;
        }
        return new Promise((resolve, reject) => {
            exec(`bun install`, { cwd: config.inDir }, (error, stdout, stderr) => {
                if (error) {
                    reject(error);
                }
                resolve(stdout);
            });
        });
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
                type: "confirm",
                name: "installDependencies",
                message: "Do you want to install dependencies?",
                default: true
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
                path: "plugins/integrations/{{name}}/src/index.ts",
                templateFile: "generators/templates/integration/src/index.ts.hbs"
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
