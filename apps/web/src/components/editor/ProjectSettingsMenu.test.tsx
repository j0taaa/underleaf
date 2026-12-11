import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProjectSettingsMenu } from "./ProjectSettingsMenu";

const files = [
  {
    id: "main",
    projectId: "project",
    path: "main.tex",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

describe("ProjectSettingsMenu", () => {
  afterEach(cleanup);

  it("renders compiler and auto compile controls", () => {
    const onRootFileChange = vi.fn();
    const onCompileEngineChange = vi.fn();
    const onAutoCompileChange = vi.fn();

    render(
      <ProjectSettingsMenu
        rootFilePath="main.tex"
        engine="latex"
        compileEngine="pdflatex"
        autoCompile={false}
        files={files}
        updating={false}
        onRootFileChange={onRootFileChange}
        onCompileEngineChange={onCompileEngineChange}
        onAutoCompileChange={onAutoCompileChange}
      />
    );

    fireEvent.click(screen.getByTitle("Project settings"));
    fireEvent.change(screen.getByLabelText("Compiler"), { target: { value: "xelatex" } });
    fireEvent.click(screen.getByRole("checkbox"));

    expect(onCompileEngineChange).toHaveBeenCalledWith("xelatex");
    expect(onAutoCompileChange).toHaveBeenCalledWith(true);
  });

  it("renders React root components without LaTeX compiler controls", () => {
    render(
      <ProjectSettingsMenu
        rootFilePath="main.tsx"
        engine="react"
        compileEngine="pdflatex"
        autoCompile={false}
        files={[{ ...files[0], path: "main.tsx" }]}
        updating={false}
        onRootFileChange={vi.fn()}
        onCompileEngineChange={vi.fn()}
        onAutoCompileChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByTitle("Project settings"));

    expect(screen.getByLabelText("Root component")).toHaveValue("main.tsx");
    expect(screen.queryByLabelText("Compiler")).not.toBeInTheDocument();
  });
});
