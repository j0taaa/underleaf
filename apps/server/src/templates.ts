import { type ProjectEngine, type ProjectKind } from "./db.js";

export type TemplateId = string;

export type ProjectTemplate = {
  name: string;
  kind: ProjectKind;
  engine: ProjectEngine;
  files: Record<string, string>;
};

export const templates: Record<TemplateId, ProjectTemplate> = {
  article: {
    name: "Article",
    kind: "document",
    engine: "latex",
    files: {
      "main.tex": `\\documentclass{article}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{A Fresh Underleaf Article}
\\author{You}
\\date{\\today}

\\begin{document}
\\maketitle

\\begin{abstract}
This is a compact starter document for writing in Underleaf.
\\end{abstract}

\\section{Introduction}
Start writing your paper here. Recompile to update the PDF preview.

\\end{document}
`
    }
  },
  "article-journal": latexTemplate("Journal Article", "document", `\\documentclass[twocolumn]{article}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{abstract}

\\title{Journal Article Title}
\\author{First Author \\and Second Author}
\\date{}

\\begin{document}
\\maketitle

\\begin{abstract}
Summarize the research question, method, result, and implication in one concise paragraph.
\\end{abstract}

\\section{Introduction}
Introduce the problem, cite the relevant literature, and state the contribution.

\\section{Method}
Describe the model, data, experiment, or proof strategy.

\\section{Results}
Present the main result with figures, tables, or equations.

\\section{Conclusion}
Summarize the contribution and identify future work.

\\end{document}
`),
  "article-conference": latexTemplate("Conference Paper", "document", `\\documentclass[10pt,twocolumn]{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Conference Paper}
\\author{Author Name \\\\ Institution \\\\ email@example.com}
\\date{}

\\begin{document}
\\maketitle

\\begin{abstract}
State the technical problem, your approach, and the primary result.
\\end{abstract}

\\section{Introduction}
Motivate the work and summarize the contribution.

\\section{Approach}
Explain the system, algorithm, or study design.

\\section{Evaluation}
Report experiments and compare against baselines.

\\section{Conclusion}
Close with impact and limitations.

\\end{document}
`),
  "article-preprint": latexTemplate("Preprint", "document", `\\documentclass[11pt]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{hyperref}

\\title{Preprint Manuscript}
\\author{You}
\\date{\\today}

\\begin{document}
\\maketitle

\\begin{abstract}
Use this format for arXiv-style drafts, technical notes, and early manuscripts.
\\end{abstract}

\\section{Introduction}
Write the motivation and contribution.

\\section{Main Result}
State and discuss the central result.

\\section{Discussion}
Describe implications, caveats, and next steps.

\\end{document}
`),
  "bibliography-natbib": latexTemplate("Natbib Bibliography", "document", `\\documentclass{article}
\\usepackage{natbib}

\\title{Bibliography Starter}
\\author{You}
\\date{\\today}

\\begin{document}
\\maketitle

This starter demonstrates author-year citations such as \\citet{knuth1984texbook} and parenthetical citations \\citep{lamport1994latex}.

\\bibliographystyle{plainnat}
\\begin{thebibliography}{9}
\\bibitem[Knuth(1984)]{knuth1984texbook}
Donald E. Knuth.
\\newblock \\emph{The TeXbook}.
\\newblock Addison-Wesley, 1984.

\\bibitem[Lamport(1994)]{lamport1994latex}
Leslie Lamport.
\\newblock \\emph{LaTeX: A Document Preparation System}.
\\newblock Addison-Wesley, 1994.
\\end{thebibliography}

\\end{document}
`),
  "book-basic": latexTemplate("Book Manuscript", "document", `\\documentclass{book}
\\usepackage{graphicx}

\\title{Book Title}
\\author{Author Name}
\\date{\\today}

\\begin{document}
\\frontmatter
\\maketitle
\\tableofcontents

\\mainmatter
\\chapter{Opening Chapter}
Begin the first chapter here.

\\chapter{Second Chapter}
Continue the manuscript with a new chapter.

\\backmatter
\\chapter{Notes}
Add appendices, references, or notes.

\\end{document}
`),
  "assignment-homework": latexTemplate("Homework Assignment", "document", `\\documentclass{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}

\\title{Homework Assignment}
\\author{Student Name}
\\date{Course Number}

\\begin{document}
\\maketitle

\\section*{Problem 1}
Write the solution with equations and explanations.

\\[
  a^2 + b^2 = c^2
\\]

\\section*{Problem 2}
Show your reasoning step by step.

\\end{document}
`),
  "cv-classic": latexTemplate("Classic CV", "document", `\\documentclass{article}
\\usepackage[margin=0.8in]{geometry}
\\usepackage{enumitem}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
  {\\LARGE Your Name}\\\\
  email@example.com \\quad city, country \\quad website.example
\\end{center}

\\section*{Experience}
\\textbf{Role, Organization} \\hfill 2024--Present
\\begin{itemize}[leftmargin=*]
  \\item Describe a measurable contribution.
  \\item Highlight tools, leadership, or domain impact.
\\end{itemize}

\\section*{Education}
\\textbf{Degree, Institution} \\hfill Year

\\section*{Skills}
LaTeX, research writing, data analysis, communication

\\end{document}
`),
  "letter-formal": latexTemplate("Formal Letter", "document", `\\documentclass{letter}
\\signature{Your Name}
\\address{Your Address \\\\ City, Country}

\\begin{document}

\\begin{letter}{Recipient Name \\\\ Organization \\\\ Address}
\\opening{Dear Recipient,}

Write the body of the letter here. Keep the message clear, direct, and professional.

\\closing{Sincerely,}
\\end{letter}

\\end{document}
`),
  "newsletter-basic": latexTemplate("Newsletter", "document", `\\documentclass{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{multicol}

\\title{Team Newsletter}
\\author{Month Year}
\\date{}

\\begin{document}
\\maketitle

\\begin{multicols}{2}
\\section*{Highlights}
Share the most important updates.

\\section*{Feature Story}
Add a short story or announcement.

\\section*{Upcoming}
List dates, events, and next steps.
\\end{multicols}

\\end{document}
`),
  "calendar-monthly": latexTemplate("Monthly Calendar", "document", `\\documentclass{article}
\\usepackage[margin=0.7in]{geometry}
\\usepackage{array}
\\pagestyle{empty}

\\begin{document}
\\begin{center}
{\\LARGE Monthly Calendar}

\\vspace{1em}
\\renewcommand{\\arraystretch}{2.4}
\\begin{tabular}{|>{\\centering\\arraybackslash}p{0.12\\linewidth}|>{\\centering\\arraybackslash}p{0.12\\linewidth}|>{\\centering\\arraybackslash}p{0.12\\linewidth}|>{\\centering\\arraybackslash}p{0.12\\linewidth}|>{\\centering\\arraybackslash}p{0.12\\linewidth}|>{\\centering\\arraybackslash}p{0.12\\linewidth}|>{\\centering\\arraybackslash}p{0.12\\linewidth}|}
\\hline
Sun & Mon & Tue & Wed & Thu & Fri & Sat \\\\ \\hline
 & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline
7 & 8 & 9 & 10 & 11 & 12 & 13 \\\\ \\hline
14 & 15 & 16 & 17 & 18 & 19 & 20 \\\\ \\hline
21 & 22 & 23 & 24 & 25 & 26 & 27 \\\\ \\hline
28 & 29 & 30 & & & & \\\\ \\hline
\\end{tabular}
\\end{center}
\\end{document}
`),
  "poster-conference": latexTemplate("Conference Poster", "document", `\\documentclass[landscape]{article}
\\usepackage[margin=0.6in]{geometry}
\\usepackage{multicol}
\\usepackage{graphicx}
\\pagestyle{empty}

\\begin{document}
\\begin{center}
  {\\Huge Poster Title}\\\\[0.5em]
  {\\Large Author Name, Institution}
\\end{center}

\\begin{multicols}{3}
\\section*{Motivation}
Describe the problem and why it matters.

\\section*{Method}
Summarize the approach with diagrams or equations.

\\section*{Results}
Show the main findings and takeaway.
\\end{multicols}

\\end{document}
`),
  "thesis-basic": latexTemplate("Thesis", "document", `\\documentclass{report}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Thesis Title}
\\author{Author Name}
\\date{\\today}

\\begin{document}
\\maketitle
\\begin{abstract}
Summarize the thesis contribution.
\\end{abstract}
\\tableofcontents

\\chapter{Introduction}
Introduce the research question and contribution.

\\chapter{Background}
Review prior work and context.

\\chapter{Method}
Describe the method in detail.

\\chapter{Conclusion}
Summarize findings and future work.

\\end{document}
`),
  report: {
    name: "Report",
    kind: "document",
    engine: "latex",
    files: {
      "main.tex": `\\documentclass{report}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Underleaf Report}
\\author{You}
\\date{\\today}

\\begin{document}
\\maketitle
\\tableofcontents

\\chapter{Overview}
Write the first chapter of your report here.

\\end{document}
`
    }
  },
  "report-lab": latexTemplate("Lab Report", "document", `\\documentclass{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Lab Report}
\\author{Student Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Objective}
State the purpose of the experiment.

\\section{Method}
Describe materials, procedure, and assumptions.

\\section{Results}
Present observations, calculations, and figures.

\\section{Discussion}
Interpret the results and sources of uncertainty.

\\end{document}
`),
  "report-technical": latexTemplate("Technical Report", "document", `\\documentclass{report}
\\usepackage[margin=1in]{geometry}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Technical Report}
\\author{Team Name}
\\date{\\today}

\\begin{document}
\\maketitle
\\tableofcontents

\\chapter{Executive Summary}
Summarize the decision, evidence, and recommendation.

\\chapter{System Overview}
Document architecture, constraints, and tradeoffs.

\\chapter{Findings}
Provide technical details, diagrams, and analysis.

\\end{document}
`),
  "beamer-simple": {
    name: "Simple Beamer Deck",
    kind: "presentation",
    engine: "latex",
    files: {
      "main.tex": `\\documentclass{beamer}
\\usetheme{Madrid}

\\title{Underleaf Slide Deck}
\\author{You}
\\date{\\today}

\\begin{document}

\\frame{\\titlepage}

\\begin{frame}{Overview}
  \\begin{itemize}
    \\item Introduce the topic.
    \\item Share the main idea.
    \\item Close with next steps.
  \\end{itemize}
\\end{frame}

\\begin{frame}{Key point}
  Add supporting details, equations, or figures here.
\\end{frame}

\\begin{frame}{Next steps}
  \\begin{enumerate}
    \\item Refine the story.
    \\item Add visuals.
    \\item Practice the timing.
  \\end{enumerate}
\\end{frame}

\\end{document}
`
    }
  },
  "beamer-modern": latexTemplate("Modern Beamer", "presentation", `\\documentclass[aspectratio=169]{beamer}
\\usetheme{Madrid}
\\usecolortheme{spruce}

\\title{Modern Presentation}
\\author{You}
\\date{\\today}

\\begin{document}
\\maketitle

\\begin{frame}{One clear idea}
  Use a concise headline and one supporting visual or list.
\\end{frame}

\\begin{frame}{Key takeaway}
  \\begin{itemize}
    \\item Keep slides focused.
    \\item Use consistent pacing.
    \\item Close with a concrete action.
  \\end{itemize}
\\end{frame}

\\end{document}
`),
  "beamer-minimal": latexTemplate("Minimal Beamer", "presentation", `\\documentclass[aspectratio=169]{beamer}
\\usetheme{default}
\\setbeamertemplate{navigation symbols}{}

\\title{Minimal Deck}
\\author{You}
\\date{\\today}

\\begin{document}
\\begin{frame}
  \\titlepage
\\end{frame}

\\begin{frame}{Focus}
  One message per slide.
\\end{frame}

\\begin{frame}{Details}
  Add supporting bullets, equations, or figures.
\\end{frame}

\\end{document}
`),
  "beamer-university": latexTemplate("University Beamer", "presentation", `\\documentclass[aspectratio=169]{beamer}
\\usetheme{Warsaw}
\\usecolortheme{seahorse}

\\title{University Presentation}
\\author{Your Name}
\\institute{Department or Lab}
\\date{\\today}

\\begin{document}
\\frame{\\titlepage}

\\begin{frame}{Agenda}
  \\tableofcontents
\\end{frame}

\\section{Context}
\\begin{frame}{Context}
  Present institutional or course context.
\\end{frame}

\\section{Work}
\\begin{frame}{Work}
  Summarize the project or research.
\\end{frame}

\\end{document}
`),
  "beamer-academic": {
    name: "Academic Talk",
    kind: "presentation",
    engine: "latex",
    files: {
      "main.tex": `\\documentclass{beamer}
\\usetheme{CambridgeUS}
\\usecolortheme{dolphin}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Research Presentation}
\\author{You}
\\institute{Your Institution}
\\date{\\today}

\\begin{document}

\\begin{frame}
  \\titlepage
\\end{frame}

\\begin{frame}{Roadmap}
  \\tableofcontents
\\end{frame}

\\section{Motivation}
\\begin{frame}{Motivation}
  \\begin{itemize}
    \\item What problem are you studying?
    \\item Why does it matter?
    \\item What is your contribution?
  \\end{itemize}
\\end{frame}

\\section{Method}
\\begin{frame}{Method}
  \\begin{block}{Approach}
    Summarize the core model, experiment, or proof strategy.
  \\end{block}
\\end{frame}

\\section{Results}
\\begin{frame}{Results}
  \\begin{exampleblock}{Main result}
    Present the key finding with enough context for the audience.
  \\end{exampleblock}
\\end{frame}

\\section{Conclusion}
\\begin{frame}{Conclusion}
  \\begin{itemize}
    \\item Summarize the result.
    \\item Name the limitation.
    \\item Point to future work.
  \\end{itemize}
\\end{frame}

\\end{document}
`
    }
  },
  "beamer-pitch": {
    name: "Pitch Deck",
    kind: "presentation",
    engine: "latex",
    files: {
      "main.tex": `\\documentclass[aspectratio=169]{beamer}
\\usetheme{Boadilla}
\\usepackage{graphicx}

\\title{Product Pitch}
\\subtitle{A clear promise in one line}
\\author{Your Team}
\\date{\\today}

\\begin{document}

\\maketitle

\\begin{frame}{The problem}
  Describe the pain point in concrete terms.
\\end{frame}

\\begin{frame}{The solution}
  Explain the product or idea in one sentence, then support it with three benefits.
\\end{frame}

\\begin{frame}{Why now}
  \\begin{itemize}
    \\item Market shift or technical change.
    \\item Customer urgency.
    \\item Team insight.
  \\end{itemize}
\\end{frame}

\\begin{frame}{Traction}
  Add metrics, pilots, users, revenue, or qualitative evidence.
\\end{frame}

\\begin{frame}{The ask}
  State what you need and what it unlocks.
\\end{frame}

\\end{document}
`
    }
  },
  "react-article": {
    name: "React Article",
    kind: "document",
    engine: "react",
    files: {
      "main.tsx": `import { Article, Callout, Figure, Section } from "./components";
import "./style.css";

export default function Document() {
  return (
    <Article title="A Fresh React Article" author="You" date={new Date().toLocaleDateString()}>
      <Section title="Introduction">
        <p>Write rich documents with React components, reusable sections, figures, callouts, and print-ready styling.</p>
        <Callout title="Authoring model">Edit TSX, recompile, and use the preview pane to inspect the rendered document.</Callout>
      </Section>
      <Section title="Example Figure">
        <Figure caption="A simple component-driven figure">
          <div className="sample-figure">React content renders here</div>
        </Figure>
      </Section>
    </Article>
  );
}
`,
      "components.tsx": reactDocumentComponents(),
      "style.css": reactDocumentStyles()
    }
  },
  "react-report": {
    name: "React Report",
    kind: "document",
    engine: "react",
    files: {
      "main.tsx": `import { MetricGrid, Report, Section, Table } from "./components";
import "./style.css";

export default function Document() {
  return (
    <Report title="Underleaf React Report" author="You" date={new Date().toLocaleDateString()}>
      <Section title="Executive Summary">
        <p>Use this template for structured reports with summary metrics, tables, and repeatable sections.</p>
        <MetricGrid metrics={[
          { label: "Draft sections", value: "4" },
          { label: "Reviewers", value: "2" },
          { label: "Status", value: "Draft" }
        ]} />
      </Section>
      <Section title="Findings">
        <Table
          columns={["Area", "Observation", "Next step"]}
          rows={[
            ["Market", "Demand is concentrated in technical teams.", "Interview five users."],
            ["Product", "Reusable components reduce layout drift.", "Expand the component set."]
          ]}
        />
      </Section>
    </Report>
  );
}
`,
      "components.tsx": reactDocumentComponents(),
      "style.css": reactDocumentStyles()
    }
  },
  "react-presentation": {
    name: "React Presentation",
    kind: "presentation",
    engine: "react",
    files: {
      "main.tsx": `import { Deck, Slide, TwoColumn } from "./components";
import "./style.css";

export default function Presentation() {
  return (
    <Deck title="React Slide Deck">
      <Slide title="React presentations">
        <p>Build slides from components, render them in the browser, and export a PDF deck.</p>
      </Slide>
      <Slide title="Why components">
        <TwoColumn
          left={<ul><li>Reusable layouts</li><li>Precise styling</li><li>Code-driven data</li></ul>}
          right={<div className="accent-box">16:9 print-ready slides</div>}
        />
      </Slide>
      <Slide title="Next steps">
        <ol>
          <li>Replace the placeholder copy.</li>
          <li>Add visuals or data components.</li>
          <li>Recompile to update the preview.</li>
        </ol>
      </Slide>
    </Deck>
  );
}
`,
      "components.tsx": reactPresentationComponents(),
      "style.css": reactPresentationStyles()
    }
  }
};

export function resolveTemplate(template?: string): TemplateId {
  if (template === "beamer") return "beamer-simple";
  if (template && Object.prototype.hasOwnProperty.call(templates, template)) {
    return template;
  }

  return "article";
}

function latexTemplate(name: string, kind: ProjectKind, mainTex: string): ProjectTemplate {
  return {
    name,
    kind,
    engine: "latex",
    files: {
      "main.tex": mainTex
    }
  };
}

function reactDocumentComponents(): string {
  return `import type { ReactNode } from "react";

export function Article({ title, author, date, children }: { title: string; author: string; date: string; children: ReactNode }) {
  return (
    <main className="page article">
      <header className="title-page">
        <p className="eyebrow">Article</p>
        <h1>{title}</h1>
        <p className="byline">{author} · {date}</p>
      </header>
      {children}
    </main>
  );
}

export function Report({ title, author, date, children }: { title: string; author: string; date: string; children: ReactNode }) {
  return (
    <main className="page report">
      <header className="report-cover">
        <p className="eyebrow">Report</p>
        <h1>{title}</h1>
        <p className="byline">{author} · {date}</p>
      </header>
      {children}
    </main>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="callout">
      <h3>{title}</h3>
      <div>{children}</div>
    </aside>
  );
}

export function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure>
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function MetricGrid({ metrics }: { metrics: Array<{ label: string; value: string }> }) {
  return (
    <div className="metric-grid">
      {metrics.map((metric) => (
        <div className="metric" key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Table({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <table>
      <thead>
        <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
`;
}

function reactDocumentStyles(): string {
  return `@page {
  size: Letter;
  margin: 0.75in;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #e9edf2;
  color: #18202f;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.page {
  width: 8.5in;
  min-height: 11in;
  margin: 24px auto;
  padding: 0.75in;
  background: white;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.16);
}

.title-page,
.report-cover {
  border-bottom: 2px solid #d6dee8;
  margin-bottom: 32px;
  padding-bottom: 24px;
}

.eyebrow {
  margin: 0 0 12px;
  color: #58677f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-size: 36px;
  line-height: 1.08;
}

.byline {
  color: #58677f;
  margin-top: 12px;
}

.section {
  break-inside: avoid;
  margin: 28px 0;
}

h2 {
  font-size: 22px;
  margin: 0 0 12px;
}

h3 {
  margin: 0 0 8px;
}

p,
li {
  font-size: 14px;
  line-height: 1.65;
}

.callout {
  border-left: 4px solid #2563eb;
  background: #eff6ff;
  margin: 18px 0;
  padding: 14px 16px;
}

.sample-figure {
  align-items: center;
  background: #f8fafc;
  border: 1px solid #d6dee8;
  display: flex;
  height: 180px;
  justify-content: center;
}

figure {
  margin: 18px 0;
}

figcaption {
  color: #58677f;
  font-size: 12px;
  margin-top: 8px;
}

.metric-grid {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, 1fr);
  margin: 20px 0;
}

.metric {
  border: 1px solid #d6dee8;
  padding: 14px;
}

.metric strong {
  display: block;
  font-size: 22px;
}

.metric span {
  color: #58677f;
  font-size: 12px;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  border: 1px solid #d6dee8;
  font-size: 12px;
  padding: 10px;
  text-align: left;
}

th {
  background: #f8fafc;
}

@media print {
  body {
    background: white;
  }

  .page {
    box-shadow: none;
    margin: 0;
  }
}
`;
}

function reactPresentationComponents(): string {
  return `import type { ReactNode } from "react";

export function Deck({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="deck" aria-label={title}>
      {children}
    </main>
  );
}

export function Slide({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="slide">
      <h1>{title}</h1>
      <div className="slide-content">{children}</div>
    </section>
  );
}

export function TwoColumn({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="two-column">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}
`;
}

function reactPresentationStyles(): string {
  return `@page {
  size: 13.333in 7.5in;
  margin: 0;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #dbe3ee;
  color: #172033;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.deck {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
}

.slide {
  aspect-ratio: 16 / 9;
  background: white;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.18);
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0 auto;
  padding: 72px;
  width: min(100%, 13.333in);
}

.slide h1 {
  font-size: 54px;
  line-height: 1.04;
  margin: 0 0 32px;
}

.slide-content {
  font-size: 28px;
  line-height: 1.35;
}

.slide-content p,
.slide-content li {
  font-size: 28px;
}

.two-column {
  display: grid;
  gap: 48px;
  grid-template-columns: 1fr 1fr;
}

.accent-box {
  align-items: center;
  background: #eff6ff;
  border: 2px solid #2563eb;
  display: flex;
  font-weight: 700;
  min-height: 220px;
  justify-content: center;
  padding: 24px;
}

@media print {
  body {
    background: white;
  }

  .deck {
    gap: 0;
    padding: 0;
  }

  .slide {
    box-shadow: none;
    break-after: page;
    height: 7.5in;
    width: 13.333in;
  }
}
`;
}
