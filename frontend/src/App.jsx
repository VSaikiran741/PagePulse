import { useState, useCallback } from "react";
import Header      from "./components/Header.jsx";
import SearchBar   from "./components/SearchBar.jsx";
import ReportView  from "./components/ReportView.jsx";
import Footer      from "./components/Footer.jsx";
import "./index.css";

export default function App() {
  const [state, setState] = useState({
    status: "idle",   // idle | loading | success | error
    report: null,
    error:  null,
    auditedUrl: "",
  });

  const handleAudit = useCallback(async (url) => {
    setState({ status: "loading", report: null, error: null, auditedUrl: url });

    try {
      const res  = await fetch("/api/audit", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ url }),
      });
      const json = await res.json();

      if (!json.success) {
        setState((s) => ({ ...s, status: "error", error: json.error }));
        return;
      }
      setState((s) => ({ ...s, status: "success", report: json.data }));

    } catch {
      setState((s) => ({
        ...s,
        status: "error",
        error:  "Cannot reach the backend. Is Spring Boot running on port 8080?",
      }));
    }
  }, []);

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <main style={{ width: "100%", maxWidth: "860px", padding: "52px 20px 60px", flex: 1 }}>
        <Header />
        <SearchBar
          onAudit={handleAudit}
          loading={state.status === "loading"}
          error={state.status === "error" ? state.error : null}
        />
        <ReportView state={state} />
      </main>
      <Footer />
    </div>
  );
}
