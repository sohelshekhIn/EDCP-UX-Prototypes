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
        : <div role="img" aria-label={`Diagram: ${title}`} dangerouslySetInnerHTML={{ __html: svg }} />}
    </figure>
  );
}
