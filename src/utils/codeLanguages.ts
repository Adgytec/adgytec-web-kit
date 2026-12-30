/** The names of the languages of code blocks, by how they are saved. */
export const CODE_LANGUAGES = [
    ["bash", "Bash"],
    ["c", "C"],
    ["cpp", "C++"],
    ["csharp", "C#"],
    ["css", "CSS"],
    ["dart", "Dart"],
    ["go", "Go"],
    ["html", "HTML"],
    ["java", "Java"],
    ["javascript", "JavaScript"],
    ["json", "JSON"],
    ["kotlin", "Kotlin"],
    ["php", "PHP"],
    ["python", "Python"],
    ["ruby", "Ruby"],
    ["rust", "Rust"],
    ["sql", "SQL"],
    ["swift", "Swift"],
    ["typescript", "TypeScript"],
    ["yaml", "YAML"],
] as const;

/** The name to show for a language, which may be one not known here. */
export function languageName(language: string) {
    return CODE_LANGUAGES.find(([id]) => id === language)?.[1] ?? language;
}

/** Short names, as they are often written after three backticks. */
const SHORT_NAMES: Record<string, string> = {
    "c#": "csharp",
    "c++": "cpp",
    cs: "csharp",
    golang: "go",
    js: "javascript",
    jsx: "javascript",
    kt: "kotlin",
    py: "python",
    rb: "ruby",
    rs: "rust",
    sh: "bash",
    shell: "bash",
    ts: "typescript",
    tsx: "typescript",
    yml: "yaml",
};

/** The language as it is saved, if the name is of one known here. */
export function languageOf(name: string | undefined) {
    const lower = name?.toLowerCase() ?? "";
    const id = SHORT_NAMES[lower] ?? lower;
    return CODE_LANGUAGES.find(([known]) => known === id)?.[0];
}
