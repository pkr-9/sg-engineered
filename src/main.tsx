import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

if (import.meta.env.PROD) {
  console.log(
    "%cHey there 👋",
    "font-size: 28px; font-weight: 800; color: #6366f1; letter-spacing: 0.4px;",
  );

  console.log(
    "%cThis is a personal portfolio built with modern web technologies.\nIf you're interested in the code or collaboration, feel free to connect!",
    "font-size: 14px; color: #94a3b8; line-height: 1.5;",
  );

  console.log(
    "%c⚡ Built with React, TypeScript, Tailwind, and a lot of curiosity.",
    "font-size: 13px; font-weight: 600; color: #10b981;",
  );
}

createRoot(document.getElementById("root")!).render(<App />);
