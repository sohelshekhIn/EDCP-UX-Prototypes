import mermaid from "mermaid";
import { useEffect, useState } from "react";
import type { Diagram } from "./diagrams";

mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict" });

/** Draws a Mermaid diagram. The description says the same thing in words for people who cannot see it. */
export function DiagramFigure({ diagram: { id, title, description, source } }: { diagram: Diagram }) {
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    mermaid.render(`diagram-${id}`, source).then(drawing => setSvg(drawing.svg), () => setFailed(true));
  }, [id, source]);
  return (
    <figure className="diagram">
      <h3>{title}</h3>
      <figcaption>{description}</figcaption>
      {failed
        ? <p role="alert">This diagram could not be drawn. Check its text in diagrams.ts.</p>
        : <div
            className={id === "review" ? "diagram-image diagram-image-scrollable" : "diagram-image"}
            role={id === "review" ? "region" : "img"}
            aria-label={id === "review" ? `Diagram: ${title}. At narrow widths, scroll horizontally to view it.` : `Diagram: ${title}`}
            tabIndex={id === "review" ? 0 : undefined}
            onKeyDown={event => {
              if (id !== "review" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
              const region = event.currentTarget;
              if (region.scrollWidth <= region.clientWidth) return;
              event.preventDefault();
              region.scrollBy({ left: event.key === "ArrowRight" ? 80 : -80 });
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />}
    </figure>
  );
}
