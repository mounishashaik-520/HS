
import { useState, useEffect } from "react";
import { C } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { SectionHead, OBtn, SectorPill } from "../SharedUI";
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

const initials = (name: string) => name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);

const getRecs = (viewed: any[], startups: any[]) => {
  if (!viewed.length) return startups.filter(s => s.trending).slice(0, 4);
  const sectors = [...new Set(viewed.map(v => startups.find(s => s.id === v.id)?.sector).filter(Boolean))];
  const seen = new Set(viewed.map(v => v.id));
  const recs = startups.filter(s => sectors.includes(s.sector) && !seen.has(s.id));
  return recs.length ? recs.slice(0, 4) : startups.filter(s => !seen.has(s.id)).slice(0, 4);
};

export function DashboardPage({ setPage }: any) {
  const { user } = useAuth();
  const { startups, viewed, trackView } = useApp();
  const [sel, setSel] = useState(null);
  const anim = useFadeIn([]);

  if (!user) return (
    <div style={{ minHeight:"calc(100vh - 58px)", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg, padding:40 }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:48, marginBottom:16 }}>🔒</div>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, marginBottom:8 }}>Sign in to view your activity</h2>
        <OBtn onClick={() => setPage("Login")}>Sign in</OBtn>
      </div>
    </div>
  );

  const recentItems = viewed.map((v: any) => ({ ...startups.find((s: any) => s.id === v.id), viewedAt:v.viewedAt })).filter((s: any) => s.name);
  const sectorCounts: any = {};
  viewed.forEach((v: any) => { const s = startups.find((x: any) => x.id === v.id); if (s) sectorCounts[s.sector] = (sectorCounts[s.sector] || 0) + 1; });
  const topSector = Object.entries(sectorCounts).sort((a: any, b: any) => b[1] - a[1])[0];

  function pick(s: any) { trackView(s.id); setSel(s); }

  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:32, ...anim }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        {/* Profile card */}
        <div style={{ background:"#fff", borderRadius:20, padding:"24px 28px", border:`1px solid ${C.border}`, marginBottom:28, display:"flex", alignItems:"center", gap:20 }}>
          <div style={{ width:66, height:66, borderRadius:"50%", background:`linear-gradient(135deg, ${C.orange}, ${C.orangeDark})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:26, flexShrink:0 }}>{initials(user.name)}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:800, fontSize:22, color:C.text, marginBottom:3 }}>{user.name}</div>
            <div style={{ fontSize:13, color:C.muted, marginBottom:8 }}>{user.email}</div>
            <span style={{ background:user.role==="contributor"?C.orangeLight:"#EFF6FF", color:user.role==="contributor"?C.orange:"#1E40AF", borderRadius:20, padding:"3px 12px", fontSize:12, fontWeight:700, textTransform:"capitalize" }}>{user.role}</span>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:36, fontWeight:900, color:C.orange }}>{viewed.length}</div>
            <div style={{ fontSize:12, color:C.muted }}>items viewed</div>
            {topSector && (
              <div style={{ marginTop:8 }}>
                <div style={{ fontSize:11, color:C.muted, marginBottom:4 }}>Top interest</div>
                <SectorPill sector={topSector[0]} />
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:32 }}>
          {[
            { label:"Total views",       value:viewed.length,                              color:C.orange },
            { label:"Sectors explored",  value:Object.keys(sectorCounts).length,          color:C.cyan   },
            { label:"Unique startups",   value:new Set(viewed.map((v: any) => v.id)).size,       color:C.purple },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:14, padding:"18px 20px", textAlign:"center" }}>
              <div style={{ fontSize:36, fontWeight:900, color, lineHeight:1 }}>{value}</div>
              <div style={{ fontSize:12, color:C.muted, marginTop:5 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        {viewed.length > 0 && (
          <div style={{ marginBottom:36 }}>
            <SectionHead badge="AI Recommendations" title="Recommended for you" />
            <div style={{ background:"linear-gradient(135deg,#f5f3ff,#ede9fe)", borderRadius:12, padding:"10px 16px", marginBottom:14, display:"flex", gap:10, alignItems:"center", fontSize:13, color:"#5b21b6" }}>
              <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:"linear-gradient(135deg,#667eea,#764ba2)", color:"#fff", borderRadius:20, padding:"2px 9px", fontSize:10, fontWeight:700 }}>✦ AI Summary</span> Personalised based on your browsing history
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
              {getRecs(viewed, startups).map((s: any) => <StartupCard key={s.id} s={s} onSelect={pick} />)}
            </div>
          </div>
        )}

        {/* Activity log */}
        <SectionHead badge="Activity log" title="Recently viewed" />
        {recentItems.length === 0 ? (
          <div style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:14, padding:40, textAlign:"center", color:C.muted }}>
            <p style={{ margin:0, fontSize:14 }}>No views yet.{" "}<button onClick={() => setPage("Startups")} style={{ background:"none", border:"none", color:C.orange, cursor:"pointer", fontWeight:600, fontSize:14, fontFamily:"inherit" }}>Explore startups</button></p>
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {recentItems.map((s: any, i: number) => (
              <div key={i} onClick={() => pick(s)} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 18px", display:"flex", alignItems:"center", gap:14, cursor:"pointer", transition:"all 0.18s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=C.orange; e.currentTarget.style.transform="translateX(4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.transform="none"; }}>
                <div style={{ width:36, height:36, borderRadius:8, background:s.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:15, flexShrink:0 }}>{s.name[0]}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:C.text }}>{s.name}</div>
                  <div style={{ fontSize:11, color:C.muted }}>{(s.pitch || "").slice(0, 60)}...</div>
                </div>
                <SectorPill sector={s.sector} />
                <span style={{ fontSize:11, color:C.muted, whiteSpace:"nowrap" }}>{new Date(s.viewedAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {sel && <StartupModal s={sel} onClose={() => setSel(null)} />}
    </div>
  );
}
