// Only for `npm run dev`. The live site is plain HTML with src/site.ts, see vite.config.ts.
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes";
import "./index.css";

createRoot(document.getElementById("root")!).render(<BrowserRouter><AppRoutes /></BrowserRouter>);
setTimeout(() => import("./site"), 300);
