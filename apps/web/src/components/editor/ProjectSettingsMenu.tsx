import { Settings } from "lucide-react";
import { useMemo, useState } from "react";
import type { CompileEngine, ProjectEngine, ProjectFile } from "../../api";
import { Button } from "../ui/button";
import { Select } from "../ui/select";

export function ProjectSettingsMenu({
  rootFilePath,
  engine,
  compileEngine,
  autoCompile,
  files,
  updating,
  onRootFileChange,
  onCompileEngineChange,
  onAutoCompileChange
}: {
  rootFilePath: string | null;
  engine: ProjectEngine;
  compileEngine: CompileEngine;
  autoCompile: boolean;
  files: ProjectFile[];
  updating: boolean;
  onRootFileChange: (rootFilePath: string | null) => void;
  onCompileEngineChange: (compileEngine: CompileEngine) => void;
  onAutoCompileChange: (autoCompile: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootFiles = useMemo(
    () => files
      .filter((file) => {
        const path = file.path.toLowerCase();
        return engine === "react" ? path.endsWith(".tsx") || path.endsWith(".jsx") : path.endsWith(".tex");
      })
      .sort((left, right) => left.path.localeCompare(right.path)),
    [engine, files]
  );
  const rootLabel = engine === "react" ? "Root component" : "Root document";
  const missingRootLabel = engine === "react" ? "No .tsx or .jsx files" : "No .tex files";

  return (
    <div className="relative">
      <Button variant="outline" size="icon" title="Project settings" onClick={() => setOpen((current) => !current)}>
        <Settings className="h-4 w-4" />
      </Button>
      {open && (
        <div className="absolute right-0 top-11 z-30 w-72 rounded-md border border-border bg-card p-3 shadow-lg">
          <div className="grid gap-3">
            <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
              {rootLabel}
              <Select
                value={rootFilePath ?? ""}
                disabled={updating || rootFiles.length === 0}
                onChange={(event) => onRootFileChange(event.target.value || null)}
              >
                <option value="">Auto detect</option>
                {rootFiles.length === 0 ? (
                  <option value="" disabled>
                    {missingRootLabel}
                  </option>
                ) : (
                  rootFiles.map((file) => (
                    <option key={file.id} value={file.path}>
                      {file.path}
                    </option>
                  ))
                )}
              </Select>
            </label>
            {engine === "latex" && (
              <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
                Compiler
                <Select
                  value={compileEngine}
                  disabled={updating}
                  onChange={(event) => onCompileEngineChange(event.target.value as CompileEngine)}
                >
                  <option value="pdflatex">pdfLaTeX</option>
                  <option value="xelatex">XeLaTeX</option>
                  <option value="lualatex">LuaLaTeX</option>
                </Select>
              </label>
            )}
            <label className="flex items-center justify-between gap-3 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground">
              <span className="min-w-0">
                <span className="block">Auto compile</span>
                <span className="mt-0.5 block text-[11px] font-normal text-muted-foreground">Recompile after autosave</span>
              </span>
              <input
                type="checkbox"
                className="h-4 w-4 accent-primary"
                checked={autoCompile}
                disabled={updating}
                onChange={(event) => onAutoCompileChange(event.target.checked)}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
