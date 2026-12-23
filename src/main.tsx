// App bootstrap
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;

createRoot(root).render(
  <HelmetProvider>
    <App />
    <Analytics />
  </HelmetProvider>,
);
