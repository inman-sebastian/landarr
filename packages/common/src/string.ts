/**
 * Converts a string to kebab case.
 * @param value - The string to convert.
 * @returns The kebab case string.
 */
export const toKebabCase = (value: string): string => {
    return value
        .toLowerCase()
        .replace(/ /g, "-")
        .replace(/[^a-z0-9-]/g, "");
};
