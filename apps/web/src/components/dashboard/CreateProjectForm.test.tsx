import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CreateProjectForm } from "./CreateProjectForm";

describe("CreateProjectForm", () => {
  afterEach(cleanup);

  it("opens from an icon button and shows grouped template previews", () => {
    render(<CreateProjectForm onCreate={vi.fn()} />);

    fireEvent.click(screen.getByLabelText("Create project"));

    const dialog = screen.getByRole("dialog", { name: "Create project" });
    expect(within(dialog).getByRole("heading", { name: /Article/ })).toBeInTheDocument();
    expect(within(dialog).getByRole("heading", { name: /Beamer/ })).toBeInTheDocument();
    expect(within(dialog).getByRole("heading", { name: /Reports/ })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Article template" })).toHaveAttribute("aria-pressed", "true");
    expect(within(dialog).getByRole("button", { name: "Select Journal Article template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Conference Paper template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Preprint template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select React Article template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select React Report template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Simple Beamer Deck template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Academic Talk template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Pitch Deck template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Modern Beamer template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Minimal Beamer template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select University Beamer template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select React Presentation template" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Select Classic CV template" })).toBeInTheDocument();
    expect(within(dialog).getAllByLabelText("Article first page preview").length).toBeGreaterThan(0);
  });

  it("updates the selected template preview", () => {
    render(<CreateProjectForm onCreate={vi.fn()} />);

    fireEvent.click(screen.getByLabelText("Create project"));
    const dialog = screen.getByRole("dialog", { name: "Create project" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Select React Presentation template" }));

    expect(within(dialog).getByRole("button", { name: "Select React Presentation template" })).toHaveAttribute("aria-pressed", "true");
    expect(within(dialog).getAllByLabelText("React Presentation first page preview").length).toBeGreaterThan(0);
  });
});
