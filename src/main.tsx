import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import { routes } from "./routes";
import "./index.css";

const root = document.getElementById("root")!;

// A shared host may also serve a direct request for a literal index.html.
if (location.pathname.endsWith("/index.html")) {
  const directory = location.pathname.replace(/index\.html$/, "");
  history.replaceState(history.state, "", directory + location.search + location.hash);
}

const router = createBrowserRouter(routes);
const app = (
  <App>
    <RouterProvider router={router} fallbackElement={<div role="status">Loading page…</div>} />
  </App>
);

if (!root.hasChildNodes()) {
  createRoot(root).render(app);
} else if (router.state.initialized) {
  hydrateRoot(root, app);
} else {
  // Leave the static page intact until the matching lazy route is ready.
  const unsubscribe = router.subscribe(state => {
    if (!state.initialized) return;
    unsubscribe();
    if (state.errors) {
      // Keep the readable version if the initial route chunk is unavailable.
      const retry = document.createElement("button");
      retry.className = "fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-md border bg-background px-4 py-3 shadow-lg";
      retry.textContent = "Interactive features unavailable. Try again";
      retry.onclick = () => location.reload();
      document.body.appendChild(retry);
    } else {
      hydrateRoot(root, app);
    }
  });
}
