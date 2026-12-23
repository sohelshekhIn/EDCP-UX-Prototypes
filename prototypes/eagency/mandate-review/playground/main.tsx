import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../shared/styles/bootstrap-3.3.7.min.css";
import "../shared/styles/mandate-review.css";
import "./playground.css";
import { Playground } from "./Playground";

createRoot(document.getElementById("root")!).render(<StrictMode><Playground /></StrictMode>);
