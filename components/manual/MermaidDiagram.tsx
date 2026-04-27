"use client";

import { useEffect, useId, useState } from "react";

type MermaidDiagramProps = {
  chart: string;
  title?: string;
};

export default function MermaidDiagram({
  chart,
  title = "Process Flowchart",
}: MermaidDiagramProps) {
  const [svg, setSvg] = useState("");
  const [error, setError] = useState(false);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;

        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          themeVariables: {
            primaryColor: "#ecfdf5",
            primaryTextColor: "#0f172a",
            primaryBorderColor: "#10b981",
            lineColor: "#64748b",
            secondaryColor: "#f8fafc",
            tertiaryColor: "#ffffff",
            fontFamily: "Arial, Helvetica, sans-serif",
          },
          flowchart: {
            curve: "basis",
            htmlLabels: true,
          },
        });

        const { svg: rendered } = await mermaid.render(`mart-pos-flow-${id}`, chart);

        if (active) {
          setSvg(rendered);
          setError(false);
        }
      } catch {
        if (active) {
          setError(true);
        }
      }
    }

    renderChart();

    return () => {
      active = false;
    };
  }, [chart, id]);

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/60 sm:p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Visual overview of the Mart POS transaction workflow from opening the
          terminal to closing the shift.
        </p>
      </div>

      {error ? (
        <pre className="overflow-hidden rounded-2xl bg-slate-950 p-4 text-[11px] leading-5 text-emerald-200 whitespace-pre-wrap break-words sm:text-xs sm:leading-6">
          <code>{chart}</code>
        </pre>
      ) : (
        <div
          className="overflow-hidden rounded-2xl border border-emerald-100 bg-[linear-gradient(180deg,#fcfffd_0%,#f6fbf9_100%)] p-2 sm:p-4 [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-full [&_svg]:min-w-0 [&_svg]:text-[10px] sm:[&_svg]:text-xs [&_svg_span]:whitespace-normal"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )}
    </div>
  );
}
