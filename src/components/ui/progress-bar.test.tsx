import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ProgressBar } from "./progress-bar";

describe("ProgressBar", () => {
  it("renders correctly", () => {
    const { container } = render(<ProgressBar value={50} />);
    const bar = container.querySelector(".bg-amber-500");
    expect(bar).toBeInTheDocument();
    expect(bar).toHaveStyle("width: 50%");
  });

  it("clamps value to 100", () => {
    const { container } = render(<ProgressBar value={150} />);
    const bar = container.querySelector(".bg-emerald-500");
    expect(bar).toHaveStyle("width: 100%");
  });

  it("shows label when showLabel is true", () => {
    const { getByText } = render(<ProgressBar value={75} showLabel />);
    expect(getByText("75%")).toBeInTheDocument();
  });
});
