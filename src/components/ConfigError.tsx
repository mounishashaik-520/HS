
import { C } from "../constants";

export function ConfigError() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F9FAFB", padding: 24 }}>
      <div style={{ maxWidth: 500, width: "100%", background: "#fff", borderRadius: 24, padding: 40, boxShadow: "0 10px 40px rgba(0,0,0,0.05)", border: "1px solid #E5E7EB" }}>
        <div style={{ width: 64, height: 64, background: "#FEF2F2", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
        
        <h1 style={{ fontSize: 24, fontWeight: 900, color: "#111827", marginBottom: 12, letterSpacing: "-0.5px" }}>
          Supabase Configuration Missing
        </h1>
        
        <p style={{ color: "#4B5563", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
          Your website is running, but it doesn't have the "keys" to talk to your database. You need to add your Supabase credentials to your environment.
        </p>

        <div style={{ background: "#F3F4F6", borderRadius: 16, padding: 24, marginBottom: 32 }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 16 }}>
            How to fix this:
          </h2>
          <ol style={{ paddingLeft: 20, margin: 0, color: "#4B5563", fontSize: 14, display: "flex", flexDirection: "column", gap: 12 }}>
            <li>Create a file named <b>.env</b> in your main folder.</li>
            <li>Copy the keys from your <b>Supabase Dashboard</b> (Settings &gt; API).</li>
            <li>Paste them into the file like this:
              <pre style={{ background: "#111827", color: "#10B981", padding: 12, borderRadius: 8, marginTop: 8, fontSize: 12, overflowX: "auto" }}>
                VITE_SUPABASE_URL=your_url_here{"\n"}
                VITE_SUPABASE_ANON_KEY=your_key_here
              </pre>
            </li>
            <li><b>Restart</b> your terminal (Ctrl+C then npm run dev).</li>
          </ol>
        </div>

        <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: 24, textAlign: "center" }}>
          <p style={{ fontSize: 13, color: "#6B7280" }}>
            Running in AI Studio? Add these to <b>Settings &gt; Secrets</b>.
          </p>
        </div>
      </div>
    </div>
  );
}
