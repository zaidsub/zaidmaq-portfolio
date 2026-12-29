import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ContentProvider, initialContent } from "./content";
import "./styles.css";

const AdminApp = lazy(() => import("./admin/AdminApp"));
const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isAdmin ? (
      <Suspense fallback={null}>
        <AdminApp />
      </Suspense>
    ) : (
      <ContentProvider value={initialContent()}>
        <App />
      </ContentProvider>
    )}
  </StrictMode>
);
