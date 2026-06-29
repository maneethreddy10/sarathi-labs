import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { StatsCard } from "./stats-card";
import { Activity } from "lucide-react";

describe("StatsCard", () => {
  it("renders title and value correctly", () => {
    render(<StatsCard title="Total Users" value={1234} icon={Activity} />);
    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("1234")).toBeInTheDocument();
  });

  it("renders trend if provided", () => {
    render(<StatsCard title="Sales" value={500} icon={Activity} trend="+5%" />);
    expect(screen.getByText("+5%")).toBeInTheDocument();
  });
});
