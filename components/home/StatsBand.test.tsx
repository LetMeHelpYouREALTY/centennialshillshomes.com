import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatsBand from "./StatsBand";

describe("StatsBand", () => {
  it("shows verified credential stats without invented volume figures", () => {
    render(<StatsBand />);

    expect(screen.getByText("Since 2008")).toBeInTheDocument();
    expect(screen.queryByText("Top 1%")).not.toBeInTheDocument();
    expect(screen.queryByText("5.0★")).not.toBeInTheDocument();
    expect(screen.queryByText(/\$638M/i)).not.toBeInTheDocument();
    expect(screen.queryByText("500+")).not.toBeInTheDocument();
  });
});
