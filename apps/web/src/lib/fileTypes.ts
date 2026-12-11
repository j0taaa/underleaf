const editableExtensions = new Set([
  ".aux",
  ".bbx",
  ".bib",
  ".bst",
  ".cbx",
  ".cls",
  ".csv",
  ".gitignore",
  ".css",
  ".json",
  ".js",
  ".jsx",
  ".log",
  ".md",
  ".ts",
  ".tsx",
  ".sty",
  ".tex",
  ".txt",
  ".xml",
  ".yaml",
  ".yml"
]);

const imageExtensions = new Set([".gif", ".jpg", ".jpeg", ".png", ".svg", ".webp"]);
const binaryExtensions = new Set([".bmp", ".eps", ".gif", ".jpg", ".jpeg", ".pdf", ".png", ".webp", ".zip"]);

export function extensionForPath(filePath: string): string {
  const basename = filePath.split("/").at(-1)?.toLowerCase() ?? filePath.toLowerCase();
  if (basename === ".gitignore") return ".gitignore";
  const match = basename.match(/\.[^.]+$/);
  return match?.[0] ?? "";
}

export function isEditableTextFile(filePath: string): boolean {
  const extension = extensionForPath(filePath);
  if (!extension) return true;
  if (editableExtensions.has(extension)) return true;
  return !binaryExtensions.has(extension) && !imageExtensions.has(extension);
}

export function isImageFile(filePath: string): boolean {
  return imageExtensions.has(extensionForPath(filePath));
}

export function editorLanguageForPath(filePath: string | null | undefined): string {
  const extension = filePath ? extensionForPath(filePath) : "";
  if (extension === ".tex" || extension === ".sty" || extension === ".cls" || extension === ".bib") return "latex";
  if (extension === ".tsx") return "typescript";
  if (extension === ".ts") return "typescript";
  if (extension === ".jsx") return "javascript";
  if (extension === ".js") return "javascript";
  if (extension === ".css") return "css";
  if (extension === ".json") return "json";
  if (extension === ".md") return "markdown";
  return "plaintext";
}

export function isCompilableSourceFile(filePath: string, engine: "latex" | "react"): boolean {
  const extension = extensionForPath(filePath);
  return engine === "react"
    ? new Set([".css", ".js", ".jsx", ".ts", ".tsx"]).has(extension)
    : extension === ".tex";
}
