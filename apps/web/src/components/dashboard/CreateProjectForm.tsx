import { Check, Code2, FilePlus2, FileText, Presentation, X } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

type TemplateOption = {
  value: string;
  label: string;
  family: string;
  engine: "LaTeX" | "React";
  description: string;
  layout: "article" | "two-column" | "report" | "cv" | "letter" | "calendar" | "poster" | "slides" | "react-doc" | "react-slides";
  accent: string;
};

const templateOptions: TemplateOption[] = [
  { value: "article", label: "Article", family: "Article", engine: "LaTeX", description: "Compact paper with title, abstract, sections, and references.", layout: "article", accent: "#334155" },
  { value: "article-journal", label: "Journal Article", family: "Article", engine: "LaTeX", description: "Two-column journal-style manuscript with abstract and structured sections.", layout: "two-column", accent: "#1d4ed8" },
  { value: "article-conference", label: "Conference Paper", family: "Article", engine: "LaTeX", description: "Dense conference format for technical submissions and proceedings.", layout: "two-column", accent: "#7c3aed" },
  { value: "article-preprint", label: "Preprint", family: "Article", engine: "LaTeX", description: "Single-column arXiv-style draft with roomy margins and hyperlinks.", layout: "article", accent: "#0f766e" },
  { value: "react-article", label: "React Article", family: "Article", engine: "React", description: "Component-driven article with callouts, figures, and print-ready styling.", layout: "react-doc", accent: "#14b8a6" },

  { value: "beamer-simple", label: "Simple Beamer Deck", family: "Beamer", engine: "LaTeX", description: "Clean deck with title, overview, content, and next-step slides.", layout: "slides", accent: "#2563eb" },
  { value: "beamer-academic", label: "Academic Talk", family: "Beamer", engine: "LaTeX", description: "Research talk with roadmap, motivation, method, results, and conclusion.", layout: "slides", accent: "#4338ca" },
  { value: "beamer-pitch", label: "Pitch Deck", family: "Beamer", engine: "LaTeX", description: "Pitch sequence for problem, solution, traction, and ask.", layout: "slides", accent: "#be123c" },
  { value: "beamer-modern", label: "Modern Beamer", family: "Beamer", engine: "LaTeX", description: "16:9 modern deck with strong title and focused content slides.", layout: "slides", accent: "#0f766e" },
  { value: "beamer-minimal", label: "Minimal Beamer", family: "Beamer", engine: "LaTeX", description: "Sparse presentation layout for talks that need minimal visual noise.", layout: "slides", accent: "#111827" },
  { value: "beamer-university", label: "University Beamer", family: "Beamer", engine: "LaTeX", description: "Institution-style academic presentation with agenda and section slides.", layout: "slides", accent: "#0369a1" },
  { value: "react-presentation", label: "React Presentation", family: "Beamer", engine: "React", description: "Component-based slide deck rendered in-browser and exported to PDF.", layout: "react-slides", accent: "#14b8a6" },

  { value: "report", label: "Report", family: "Reports", engine: "LaTeX", description: "Long-form report with title page, table of contents, and chapters.", layout: "report", accent: "#475569" },
  { value: "report-lab", label: "Lab Report", family: "Reports", engine: "LaTeX", description: "Experiment report with objective, method, results, and discussion.", layout: "article", accent: "#15803d" },
  { value: "report-technical", label: "Technical Report", family: "Reports", engine: "LaTeX", description: "Structured technical document for architecture, findings, and recommendations.", layout: "report", accent: "#0f766e" },
  { value: "react-report", label: "React Report", family: "Reports", engine: "React", description: "Component report with metrics, tables, and reusable content blocks.", layout: "react-doc", accent: "#14b8a6" },

  { value: "thesis-basic", label: "Thesis", family: "Theses", engine: "LaTeX", description: "Thesis starter with abstract, table of contents, and chapter structure.", layout: "report", accent: "#581c87" },
  { value: "book-basic", label: "Book Manuscript", family: "Books", engine: "LaTeX", description: "Book project with front matter, chapters, and back matter.", layout: "report", accent: "#92400e" },
  { value: "bibliography-natbib", label: "Natbib Bibliography", family: "Bibliographies", engine: "LaTeX", description: "Citation starter with natbib examples and bibliography structure.", layout: "article", accent: "#365314" },
  { value: "assignment-homework", label: "Homework Assignment", family: "Assignments", engine: "LaTeX", description: "Problem-set format for coursework, equations, and step-by-step solutions.", layout: "article", accent: "#b45309" },
  { value: "cv-classic", label: "Classic CV", family: "CVs & Resumes", engine: "LaTeX", description: "Single-page CV with experience, education, and skills sections.", layout: "cv", accent: "#1f2937" },
  { value: "letter-formal", label: "Formal Letter", family: "Letters", engine: "LaTeX", description: "Formal letter layout with sender, recipient, opening, and closing.", layout: "letter", accent: "#334155" },
  { value: "newsletter-basic", label: "Newsletter", family: "Newsletters", engine: "LaTeX", description: "Two-column newsletter for highlights, feature stories, and events.", layout: "two-column", accent: "#0e7490" },
  { value: "calendar-monthly", label: "Monthly Calendar", family: "Calendars", engine: "LaTeX", description: "Printable monthly calendar grid for planning and scheduling.", layout: "calendar", accent: "#7c2d12" },
  { value: "poster-conference", label: "Conference Poster", family: "Posters", engine: "LaTeX", description: "Landscape poster layout with title band and three content columns.", layout: "poster", accent: "#991b1b" }
];

const templateFamilies = Array.from(new Set(templateOptions.map((option) => option.family)));

export function CreateProjectForm({
  onCreate
}: {
  onCreate: (input: { name: string; template: string }) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Untitled Project");
  const [template, setTemplate] = useState("article");
  const [creating, setCreating] = useState(false);
  const selectedTemplate = useMemo(() => templateOptions.find((option) => option.value === template) ?? templateOptions[0], [template]);

  const close = () => {
    if (!creating) setOpen(false);
  };

  const createProject = async () => {
    setCreating(true);
    try {
      await onCreate({ name, template });
      setOpen(false);
    } finally {
      setCreating(false);
    }
  };

  return (
    <>
      <Button variant="outline" size="icon" title="Create project" aria-label="Create project" onClick={() => setOpen(true)}>
        <FilePlus2 className="h-4 w-4" />
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4" role="presentation" onMouseDown={close}>
          <form
            aria-modal="true"
            className="max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-md border border-border bg-card shadow-xl"
            role="dialog"
            aria-labelledby="create-project-title"
            onMouseDown={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault();
              void createProject();
            }}
          >
            <div className="flex h-12 items-center justify-between border-b border-border px-4">
              <div className="flex min-w-0 items-center gap-2">
                <FilePlus2 className="h-4 w-4 text-primary" />
                <h2 id="create-project-title" className="truncate text-sm font-semibold">
                  Create project
                </h2>
              </div>
              <Button type="button" variant="ghost" size="icon" title="Close" aria-label="Close" onClick={close}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid max-h-[calc(92vh-7rem)] min-h-0 gap-4 overflow-auto p-4 xl:grid-cols-[minmax(0,1fr)_340px]">
              <div className="min-w-0 space-y-4">
                <Input value={name} onChange={(event) => setName(event.target.value)} aria-label="Project name" />
                {templateFamilies.map((family) => (
                  <section key={family} className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {family}
                      <span className="ml-2 font-normal normal-case text-muted-foreground">{templateOptions.filter((option) => option.family === family).length} templates</span>
                    </h3>
                    <div className="grid gap-2 md:grid-cols-2 2xl:grid-cols-3">
                      {templateOptions.filter((option) => option.family === family).map((option) => {
                        const selected = option.value === template;
                        return (
                          <button
                            type="button"
                            aria-label={`Select ${option.label} template`}
                            aria-pressed={selected}
                            className={cn(
                              "grid min-h-[184px] grid-cols-[112px_minmax(0,1fr)] gap-3 rounded-md border bg-background p-3 text-left transition-colors hover:border-primary/60 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              selected ? "border-primary bg-primary/5" : "border-border"
                            )}
                            key={option.value}
                            onClick={() => setTemplate(option.value)}
                          >
                            <TemplateFirstPagePreview option={option} compact />
                            <span className="min-w-0">
                              <span className="flex items-center justify-between gap-2">
                                <span className="truncate text-sm font-semibold">{option.label}</span>
                                {selected && <Check className="h-4 w-4 shrink-0 text-primary" />}
                              </span>
                              <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                {option.engine === "React" ? <Code2 className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                                {option.engine}
                              </span>
                              <span className="mt-2 block max-h-[5rem] overflow-hidden text-xs leading-5 text-muted-foreground">{option.description}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
              <aside className="min-w-0 space-y-3 border-t border-border pt-4 xl:border-l xl:border-t-0 xl:pl-4 xl:pt-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{selectedTemplate.label}</p>
                    <p className="text-xs text-muted-foreground">{selectedTemplate.family} · {selectedTemplate.engine}</p>
                  </div>
                  {selectedTemplate.layout === "slides" || selectedTemplate.layout === "react-slides" ? <Presentation className="h-4 w-4 text-primary" /> : <FileText className="h-4 w-4 text-primary" />}
                </div>
                <TemplateFirstPagePreview option={selectedTemplate} />
                <p className="text-sm leading-6 text-muted-foreground">{selectedTemplate.description}</p>
              </aside>
            </div>
            <div className="flex h-14 items-center justify-end gap-2 border-t border-border px-4">
              <Button type="button" variant="outline" onClick={close} disabled={creating}>
                Cancel
              </Button>
              <Button type="submit" disabled={creating || !name.trim()}>
                <FilePlus2 className="h-4 w-4" />
                {creating ? "Creating..." : "Create"}
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

function TemplateFirstPagePreview({ option, compact = false }: { option: TemplateOption; compact?: boolean }) {
  const isSlide = option.layout === "slides" || option.layout === "react-slides";
  return (
    <span
      aria-label={`${option.label} first page preview`}
      className={cn(
        "block overflow-hidden rounded border border-border bg-[#d7dde5] p-2 shadow-sm",
        compact ? "h-40 w-28" : "aspect-[0.72] w-full"
      )}
    >
      {isSlide ? <SlidePreview option={option} /> : <DocumentPreview option={option} />}
    </span>
  );
}

function DocumentPreview({ option }: { option: TemplateOption }) {
  return (
    <span className="block h-full rounded-sm bg-white p-[7%] shadow-sm">
      <span className="mb-[5%] block h-[3%] w-1/3 rounded-sm" style={{ backgroundColor: option.accent }} />
      {option.layout === "letter" ? (
        <span className="grid h-full grid-rows-[0.18fr_0.16fr_1fr_0.2fr] gap-[4%]">
          <PreviewLines count={3} widths={["48%", "35%", "42%"]} />
          <PreviewLines count={2} widths={["52%", "46%"]} />
          <PreviewLines count={7} widths={["96%", "88%", "92%", "76%", "90%", "84%", "58%"]} />
          <PreviewLines count={2} widths={["34%", "28%"]} />
        </span>
      ) : option.layout === "calendar" ? (
        <span className="grid h-[82%] grid-cols-7 grid-rows-6 gap-px rounded-sm bg-[#cbd5e1] p-px">
          {Array.from({ length: 42 }).map((_, index) => (
            <span className="bg-white" key={index} />
          ))}
        </span>
      ) : option.layout === "poster" ? (
        <span className="grid h-[82%] grid-rows-[0.18fr_1fr] gap-[5%]">
          <span className="rounded-sm" style={{ backgroundColor: option.accent }} />
          <span className="grid grid-cols-3 gap-[4%]">
            <PreviewColumn />
            <PreviewColumn />
            <PreviewColumn />
          </span>
        </span>
      ) : option.layout === "cv" ? (
        <span className="grid h-[82%] grid-rows-[0.16fr_1fr] gap-[5%]">
          <span className="grid gap-[18%]">
            <span className="h-full w-2/3 rounded-sm" style={{ backgroundColor: option.accent }} />
            <span className="h-full w-1/2 rounded-sm bg-[#cbd5e1]" />
          </span>
          <span className="grid gap-[4%]">
            <PreviewLines count={2} widths={["32%", "92%"]} />
            <PreviewLines count={2} widths={["32%", "84%"]} />
            <PreviewLines count={2} widths={["32%", "72%"]} />
          </span>
        </span>
      ) : option.layout === "two-column" ? (
        <span className="grid h-[82%] grid-rows-[0.2fr_1fr] gap-[5%]">
          <span className="grid gap-[14%]">
            <span className="h-full w-3/4 rounded-sm" style={{ backgroundColor: option.accent }} />
            <span className="h-full w-full rounded-sm bg-[#e2e8f0]" />
          </span>
          <span className="grid grid-cols-2 gap-[5%]">
            <PreviewColumn />
            <PreviewColumn />
          </span>
        </span>
      ) : (
        <span className="grid h-[82%] grid-rows-[0.22fr_1fr] gap-[5%]">
          <span className="grid gap-[12%]">
            <span className="h-full w-4/5 rounded-sm" style={{ backgroundColor: option.accent }} />
            <span className="h-full w-full rounded-sm bg-[#e2e8f0]" />
          </span>
          <span className="grid gap-[4%]">
            <PreviewLines count={option.layout === "report" ? 9 : 7} widths={["96%", "88%", "92%", "74%", "90%", "84%", "68%", "78%", "58%"]} />
          </span>
        </span>
      )}
    </span>
  );
}

function SlidePreview({ option }: { option: TemplateOption }) {
  return (
    <span className="grid h-full grid-rows-[0.18fr_1fr_0.12fr] gap-[6%] rounded-sm p-[7%]" style={{ backgroundColor: option.accent }}>
      <span className="rounded-sm bg-white/90" />
      <span className="grid grid-cols-[1fr_1.35fr] gap-[6%]">
        <span className="rounded-sm bg-white/85" />
        <span className="grid gap-[8%]">
          <span className="rounded-sm bg-white/90" />
          <span className="rounded-sm bg-white/65" />
          <span className="rounded-sm bg-white/65" />
          <span className="rounded-sm bg-white/45" />
        </span>
      </span>
      <span className="w-2/5 rounded-sm bg-white/55" />
    </span>
  );
}

function PreviewColumn() {
  return (
    <span className="grid gap-[5%]">
      <span className="rounded-sm bg-[#cbd5e1]" />
      <span className="rounded-sm bg-[#e2e8f0]" />
      <span className="rounded-sm bg-[#e2e8f0]" />
      <span className="rounded-sm bg-[#e2e8f0]" />
      <span className="rounded-sm bg-[#cbd5e1]" />
      <span className="rounded-sm bg-[#e2e8f0]" />
    </span>
  );
}

function PreviewLines({ count, widths }: { count: number; widths: string[] }) {
  return (
    <span className="grid gap-[18%]">
      {Array.from({ length: count }).map((_, index) => (
        <span className="h-full rounded-sm bg-[#dbe4ee]" key={index} style={{ width: widths[index % widths.length] }} />
      ))}
    </span>
  );
}
