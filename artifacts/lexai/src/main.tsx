import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Wake the Render free-tier API while the client app and Clerk initialize.
// This is deliberately fire-and-forget so the UI never waits for the cold start.
void fetch("/api/healthz", {
  method: "GET",
  headers: { Accept: "application/json" },
  cache: "no-store",
}).catch(() => undefined);

createRoot(document.getElementById("root")!).render(<App />);
