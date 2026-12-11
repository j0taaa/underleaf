import { Download, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api, type CompileDiagnostic, type CompileJob } from "../../api";
import { Button } from "../ui/button";
import { CompileDiagnosticsPanel } from "./CompileDiagnosticsPanel";

export function ReactPreviewPane({
  projectId,
  compileJob,
  previewNonce,
  onReload,
  onSourceLocated,
  onDiagnosticSelected
}: {
  projectId: string;
  compileJob: CompileJob | null;
  previewNonce: number;
  onReload: () => void;
  onSourceLocated: (location: { fileId: string; line: number; column: number }) => void;
  onDiagnosticSelected: (diagnostic: CompileDiagnostic) => void;
}) {
  const [sourceStatus, setSourceStatus] = useState<string | null>(null);
  const previewUrl = useMemo(() => api.reactPreviewUrl(projectId, previewNonce), [previewNonce, projectId]);
  const pdfUrl = useMemo(() => api.pdfUrl(projectId, previewNonce), [previewNonce, projectId]);
  const previewOrigin = useMemo(() => new URL(previewUrl, window.location.href).origin, [previewUrl]);

  useEffect(() => {
    const onMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin && event.origin !== previewOrigin) return;
      if (!event.data || event.data.type !== "underleaf-source" || typeof event.data.source !== "string") return;

      setSourceStatus("Finding source...");
      try {
        const location = await api.locateReactSource(projectId, event.data.source);
        if (!location) {
          setSourceStatus("No source match found");
          return;
        }
        onSourceLocated(location);
        setSourceStatus(`${location.path}:${location.line}`);
      } catch (error) {
        setSourceStatus(error instanceof Error ? error.message : "Source lookup failed");
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onSourceLocated, previewOrigin, projectId]);

  return (
    <div className="flex min-h-0 flex-col bg-[#e9edf2]">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-border bg-white px-3">
        <div className="min-w-0">
          <span className="text-sm font-medium">React Preview</span>
          {sourceStatus && <span className="ml-2 hidden truncate text-xs text-muted-foreground sm:inline">{sourceStatus}</span>}
        </div>
        <div className="flex items-center gap-1">
          {compileJob?.status === "success" && (
            <a
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href={pdfUrl}
              download
              title="Download PDF"
            >
              <Download className="h-4 w-4" />
            </a>
          )}
          <Button variant="ghost" size="icon" title="Reload preview" onClick={onReload}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {compileJob?.status === "success" ? (
        <iframe
          className="min-h-0 flex-1 border-0 bg-white"
          key={previewUrl}
          src={previewUrl}
          sandbox="allow-scripts allow-same-origin"
          title="React preview"
        />
      ) : (
        <div className="flex min-h-0 flex-1 flex-col overflow-auto p-4">
          <div className="rounded-md border border-border bg-muted p-4 text-sm text-muted-foreground">
            Recompile the project to generate a React preview.
          </div>
          {compileJob?.status === "error" && (
            <CompileDiagnosticsPanel compileJob={compileJob} onDiagnosticSelected={onDiagnosticSelected} />
          )}
        </div>
      )}
    </div>
  );
}
