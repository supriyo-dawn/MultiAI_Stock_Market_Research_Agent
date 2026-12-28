// @vitest-environment jsdom
import { render, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { RiskPlot } from "./risk-panel.jsx";

vi.mock("plotly.js-dist-min", () => ({
  default: {
    react: (element) => { element.classList.add("js-plotly-plot"); return Promise.resolve(); },
    purge: () => {},
    Plots: { resize: () => {} },
  },
}));

const traces = [];
const layout = {};

it("keeps the class Plotly adds once the chart has loaded", async () => {
  // Without js-plotly-plot, Plotly's stylesheet no longer applies and the chart's layers stack below each other.
  const { container } = render(<RiskPlot label="Price" traces={traces} layout={layout} />);
  await waitFor(() => expect(container.querySelector(".risk-chart-canvas").className).not.toContain("is-loading"));
  expect(container.querySelector(".js-plotly-plot")).not.toBeNull();
});
