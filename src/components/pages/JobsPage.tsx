
import { useState, useEffect } from "react";
import { C } from "../../constants";
import { useApp } from "../../context/AppContext";
import { JobModal } from "../Modals";

function useFadeIn(deps: any[] = []) {
  const [op, setOp] = useState(0);
  const [ty, setTy] = useState(16);
  useEffect(() => {
    setOp(0); setTy(16);
    const t = setTimeout(() => { setOp(1); setTy(0); }, 30);
    return () => clearTimeout(t);
  }, deps);
  return { opacity: op, transform: `translateY(${ty}px)`, transition: "opacity 0.35s ease, transform 0.35s ease" };
}

export function JobsPage() {
  const { jobs } = useApp();
  const [mode, setMode] = useState("All");
  const [sel, setSel] = useState(null);
  const filtered = jobs.filter((j: any) => mode === "All" || j.mode === mode);
  const modeC: any = { Remote:["#F0FDF4","#166534"], Hybrid:["#FFFBEB","#92400E"], "On-site":["#EFF6FF","#1E40AF"] };
  const anim = useFadeIn([mode]);
  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:28 }}>
      <div style={{ display:"flex", gap:8, marginBottom:22 }}>
        {["All","Remote","Hybrid","On-site"].map(m => (
          <button key={m} onClick={() => setMode(m)} style={{ background:mode===m?C.orange:"#fff", color:mode===m?"#fff":C.text, border:`1px solid ${mode===m?C.orange:C.border}`, borderRadius:20, padding:"6px 16px", fontSize:12, fontWeight:mode===m?700:400, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}>{m}</button>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:11, ...anim }}>
        {filtered.map((j: any) => {
          const [mbg, mtxt] = modeC[j.mode] || ["#F3F4F6", C.muted];
          return (
            <div key={j.id} onClick={() => setSel(j)} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:13, padding:"15px 20px", display:"flex", alignItems:"center", gap:16, transition:"all 0.2s", cursor:"pointer" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=C.orange; e.currentTarget.style.boxShadow="0 4px 16px rgba(255,107,53,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.boxShadow="none"; }}>
              <div style={{ width:40, height:40, borderRadius:9, background:C.navy, display:"flex", alignItems:"center", justifyContent:"center", color:C.orange, fontWeight:900, fontSize:15, flexShrink:0 }}>{j.company[0]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14, color:C.text }}>{j.title}</div>
                <div style={{ fontSize:12, color:C.muted, margin:"2px 0 6px" }}>{j.company} · {j.exp} · Rs {j.salMin}-{j.salMax} LPA</div>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                  {j.skills.map((s: string) => <span key={s} style={{ background:"#F3F4F6", color:C.muted, borderRadius:20, padding:"2px 8px", fontSize:11 }}>{s}</span>)}
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:7, flexShrink:0 }}>
                <span style={{ background:mbg, color:mtxt, borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{j.mode}</span>
                <a href={`https://wa.me/${j.wa}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ background:"#25D366", color:"#fff", borderRadius:8, padding:"7px 13px", fontWeight:700, fontSize:12, textDecoration:"none" }}>Apply on WhatsApp</a>
              </div>
            </div>
          );
        })}
      </div>
      {sel && <JobModal j={sel} onClose={() => setSel(null)} />}
    </div>
  );
}
