// Mount the standalone admin console.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { WorkspaceProvider } from "./workspace";
import "./styles/base.css";
import "./styles/admin.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WorkspaceProvider>
      <App />
    </WorkspaceProvider>
  </StrictMode>,
);
