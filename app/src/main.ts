import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app.tsx";

/**
 * Browser bootstrap
 *
 * The HTML module runs after the document is parsed. A single React root
 * owns the whole application. CLI setup runs separately in Node.
 */
const root = document.getElementById("app");
if (!root) throw new Error("Missing #app in index.html");
createRoot(root).render(createElement(App));
