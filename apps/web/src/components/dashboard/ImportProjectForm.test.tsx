import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ImportProjectForm } from "./ImportProjectForm";

describe("ImportProjectForm", () => {
  afterEach(cleanup);

  it("opens from an icon button and shows archive fields", () => {
    render(<ImportProjectForm importing={false} onImport={vi.fn()} />);

    fireEvent.click(screen.getByLabelText("Import project"));

    const dialog = screen.getByRole("dialog", { name: "Import project" });
    expect(within(dialog).getByLabelText("Imported project name")).toBeInTheDocument();
    expect(within(dialog).getByLabelText("Project archive")).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: /Import/ })).toBeDisabled();
  });
});
