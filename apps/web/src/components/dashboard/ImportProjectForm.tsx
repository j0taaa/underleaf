import { Archive, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function ImportProjectForm({
  importing,
  onImport
}: {
  importing: boolean;
  onImport: (input: { file: File; name?: string }) => Promise<void>;
}) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const close = () => {
    if (!importing) setOpen(false);
  };

  const importProject = async () => {
    if (!file) return;
    await onImport({ file, name });
    setName("");
    setFile(null);
    setOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <>
      <Button variant="outline" size="icon" title="Import project" aria-label="Import project" onClick={() => setOpen(true)}>
        <Upload className="h-4 w-4" />
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4" role="presentation" onMouseDown={close}>
          <form
            aria-modal="true"
            className="w-full max-w-md rounded-md border border-border bg-card shadow-xl"
            role="dialog"
            aria-labelledby="import-project-title"
            onMouseDown={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault();
              void importProject();
            }}
          >
            <div className="flex h-12 items-center justify-between border-b border-border px-4">
              <div className="flex min-w-0 items-center gap-2">
                <Archive className="h-4 w-4 text-primary" />
                <h2 id="import-project-title" className="truncate text-sm font-semibold">
                  Import project
                </h2>
              </div>
              <Button type="button" variant="ghost" size="icon" title="Close" aria-label="Close" onClick={close}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-3 p-4">
              <Input value={name} onChange={(event) => setName(event.target.value)} aria-label="Imported project name" placeholder="Project name" />
              <Input
                ref={fileInputRef}
                type="file"
                accept=".zip,.tar,.tar.gz,.tgz,application/zip,application/gzip"
                aria-label="Project archive"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              />
              {file && (
                <div className="rounded-md border border-border bg-muted p-3 text-sm">
                  <p className="truncate font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
              )}
            </div>
            <div className="flex h-14 items-center justify-end gap-2 border-t border-border px-4">
              <Button type="button" variant="outline" onClick={close} disabled={importing}>
                Cancel
              </Button>
              <Button type="submit" disabled={!file || importing}>
                <Upload className="h-4 w-4" />
                {importing ? "Importing..." : "Import"}
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

function formatFileSize(size: number): string {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / 1024 / 1024).toFixed(1)} MB`;
}
