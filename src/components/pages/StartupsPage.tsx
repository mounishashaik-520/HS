
import { useState, useEffect } from "react";
import { C, SC, STC, SECTORS } from "../../constants";
import { useApp } from "../../context/AppContext";
import { StartupCard } from "../StartupCard";
import { StartupModal } from "../Modals";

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

export function StartupsPage() {
  const { startups, trackView } = useApp();
  const [sector, setSector] = useState("All");
  const [stage, setStage] = useState("All");
  const [hiring, setHiring] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);
  const stageOpts = ["All", ...Object.keys(STC)];
  const anim = useFadeIn([sector, stage, hiring]);

  const filtered = startups.filter((s: any) =>
    (sector === "All" || s.sector === sector) &&
    (stage === "All" || s.stage === stage) &&
    (!hiring || s.isHiring) &&
    (q === "" || s.name.toLowerCase().includes(q.toLowerCase()) || s.pitch.toLowerCase().includes(q.toLowerCase()))
  );

  function pick(s: any) { trackView(s.id); setSel(s); }

  return (
    <div style={{ display:"flex", minHeight:"calc(100vh - 58px)", background:C.bg }}>
      {/* Sidebar */}
      <div style={{ width:210, flexShrink:0, padding:"20px 16px", background:"#fff", borderRight:`1px solid ${C.border}`, overflowY:"auto" }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search startups..." style={{ width:"100%", border:`1px solid ${C.border}`, borderRadius:8, padding:"7px 10px", fontSize:12, marginBottom:18, outline:"none", boxSizing:"border-box", fontFamily:"inherit" }} />
        <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Sector</div>
        <div onClick={() => setSector("All")} style={{ fontSize:12, padding:"5px 8px", borderRadius:6, cursor:"pointer", marginBottom:3, background:sector==="All"?C.orangeLight:"none", color:sector==="All"?C.orange:C.text, fontWeight:sector==="All"?700:400 }}>All sectors</div>
        {SECTORS.filter(s => s !== "All").map(s => {
          const sc = SC[s as keyof typeof SC]; const a = sector === s;
          return <div key={s} onClick={() => setSector(s)} style={{ fontSize:12, padding:"5px 8px", borderRadius:6, cursor:"pointer", marginBottom:2, background:a?sc.bg:"none", color:a?sc.text:C.text, fontWeight:a?700:400, display:"flex", alignItems:"center", gap:6, border:a?`1px solid ${sc.border}`:"1px solid transparent" }}><span style={{ width:7, height:7, borderRadius:"50%", background:sc.dot, flexShrink:0 }} />{s}</div>;
        })}
        <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, margin:"16px 0 8px" }}>Stage</div>
        {stageOpts.map(s => <div key={s} onClick={() => setStage(s)} style={{ fontSize:12, padding:"5px 8px", borderRadius:6, cursor:"pointer", marginBottom:2, background:stage===s?C.orangeLight:"none", color:stage===s?C.orange:C.text, fontWeight:stage===s?700:400 }}>{s}</div>)}
        <div style={{ marginTop:16, display:"flex", alignItems:"center", gap:8, cursor:"pointer" }} onClick={() => setHiring(!hiring)}>
          <div style={{ width:34, height:19, borderRadius:10, background:hiring?C.orange:C.border, transition:"background 0.2s", position:"relative", flexShrink:0 }}>
            <div style={{ width:15, height:15, borderRadius:"50%", background:"#fff", position:"absolute", top:2, left:hiring?17:2, transition:"left 0.2s" }} />
          </div>
          <span style={{ fontSize:12, color:C.text }}>Hiring only</span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex:1, padding:22 }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:14, padding:"10px 14px", background:"#fff", borderRadius:10, border:`1px solid ${C.border}`, alignItems:"center" }}>
          <span style={{ fontSize:11, fontWeight:600, color:C.muted }}>Color key:</span>
          {["HR Tech","AI/ML","Edtech","AgriTech"].map((s) => { const sc = SC[s as keyof typeof SC]; return <span key={s} style={{ display:"inline-flex", alignItems:"center", gap:4, fontSize:11, color:C.text }}><span style={{ width:8, height:8, borderRadius:"50%", background:sc.dot }} />{s}</span>; })}
          <span style={{ marginLeft:"auto", fontSize:11, color:C.muted }}>Click any card for details</span>
        </div>
        <div style={{ fontSize:13, color:C.muted, marginBottom:14 }}><b style={{ color:C.text }}>{filtered.length}</b> startups{sector !== "All" && <span> in <b style={{ color:SC[sector as keyof typeof SC]?.dot }}>{sector}</b></span>}</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, ...anim }}>
          {filtered.map((s: any) => <StartupCard key={s.id} s={s} onSelect={pick} />)}
        </div>
        {filtered.length === 0 && <div style={{ textAlign:"center", padding:60, color:C.muted }}>No startups match your filters.</div>}
      </div>
      {sel && <StartupModal s={sel} onClose={() => setSel(null)} />}
    </div>
  );
}
