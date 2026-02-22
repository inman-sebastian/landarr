import handlebars from "handlebars";
import childProcess from "node:child_process";
import path from "node:path";
import url from "node:url";
import fs from "node:fs";
import os from "node:os";

/** @typedef {"integration" | "theme" | "widget"} PluginType */

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.join(__dirname, "..");
const PLUGINS_DIR = path.join(ROOT_DIR, "plugins");
const INTEGRATIONS_DIR = path.join(PLUGINS_DIR, "integrations");
const THEMES_DIR = path.join(PLUGINS_DIR, "themes");
const WIDGETS_DIR = path.join(PLUGINS_DIR, "widgets");

const [command, ...args] = process.argv.slice(2);

/**
 * Execute a command asynchronously.
 * @param {string} command The command to execute.
 * @param {childProcess.ExecOptions} options The options to pass to the command.
 * @returns {Promise<string>}
 */
async function exec(command, options = { stdio: "inherit" }) {
    return new Promise((resolve, reject) => {
        childProcess.exec(command, options, (error, stdout, stderr) => {
            error && reject(error);
            stdout && resolve(stdout);
            stderr && reject(stderr);
        });
    });
}

/**
 * Check if a package is installed on the operating system.
 * @param {string} packageName The name of the package to check.
 * @returns {Promise<boolean>}
 */
async function osPackageInstalled(packageName) {
    return os.platform() === "win32"
        ? exec(`where ${packageName}`).then(() => true).catch(() => false)
        : exec(`which ${packageName}`).then(() => true).catch(() => false);
}

/**
 * Get the username from the git config.
 * @returns {Promise<string>}
 */
async function gitUserName() {
    return exec("git config user.name").then(stdout => stdout.trim()).catch(() => "");
}

/**
 * Get the user email from the git config.
 * @returns {Promise<string>}
 */
async function gitUserEmail() {
    return exec("git config user.email").then(stdout => stdout.trim()).catch(() => "");
}

/**
 * Copy a directory.
 * @param {string} source 
 * @param {string} destination
 * @param {fs.CopyOptions} options
 * @returns {Promise<void>}
 */
async function copyDirectory(source, destination, options = { recursive: true }) {
    const sourcePath = path.resolve(ROOT_DIR, source);
    const destinationPath = path.resolve(ROOT_DIR, destination);
    await fs.promises.cp(sourcePath, destinationPath, options);
}

/**
 * Get all files in a directory recursively.
 * @param {string} directory 
 * @returns {Promise<string[]>}
 */
async function* directoryFiles(directory) {
    const directoryPath = path.resolve(ROOT_DIR, directory);
    const files = await fs.promises.readdir(directoryPath, { withFileTypes: true });
    for (const file of files) {
        if (file.isDirectory()) {
            yield* directoryFiles(path.resolve(directory, file.name));
        } else {
            yield path.resolve(directory, file.name);
        }
    }
}

/**
 * Create a new plugin.
 * @param {PluginType} type The type of plugin to create.
 * @param {string} name The name of the plugin to create.
 * @param {Object} data The data to use to compile the templates.
 * @returns {Promise<void>}
 */
async function createPlugin(type, name, data) {
    // Copy the template files to the plugin directory.
    const pluginPath = path.join(PLUGINS_DIR, `${type}s`, name);
    await copyDirectory(`generators/templates/${type}`, pluginPath);

    // Compile and replace the templates with the data.
    for await (const file of directoryFiles(pluginPath)) {
        const template = await fs.promises.readFile(file, "utf8");
        const compiled = handlebars.compile(template);
        const result = compiled({ name, ...data });
        await fs.promises.writeFile(file, result);
        await fs.promises.rename(file, file.replace(".hbs", ""));
    }

    // Install the dependencies.
    await exec(`bun install`, { cwd: pluginPath });
}

/**
 * Create a new integration plugin.
 * @param {string} name The name of the integration to create.
 * @param {Object} data The data to use to compile the templates.
 * @returns {Promise<void>}
 */
async function createIntegration(name, data) {
    await createPlugin("integration", name, data);
}

/**
 * Create a new theme plugin.
 * @param {string} name The name of the theme to create.
 * @param {Object} data The data to use to compile the templates.
 * @returns {Promise<void>}
 */
async function createTheme(name, data) {
    await createPlugin("theme", name, data);
}

/**
 * Create a new widget plugin.
 * @param {string} name The name of the widget to create.
 * @param {Object} data The data to use to compile the templates.
 * @returns {Promise<void>}
 */
async function createWidget(name, data) {
    await createPlugin("widget", name, data);
}

async function main() {
    const authorName = await gitUserName();
    const authorEmail = await gitUserEmail();

    const hasGit = await osPackageInstalled("git");
    const hasBun = await osPackageInstalled("bun");
    const hasNode = await osPackageInstalled("node");

    await createIntegration("test", { authorName, authorEmail });

    if (!hasGit) {
        console.error("Git is not installed. Please install it and try again.");
        process.exit(1);
    }

}

main();
