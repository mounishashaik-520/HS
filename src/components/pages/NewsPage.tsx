
import { useState, useEffect } from "react";
import { C } from "../../constants";
import { Card, OBtn } from "../SharedUI";
import { useApp } from "../../context/AppContext";
import { NewsModal } from "../Modals";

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

export function NewsPage() {
  const { news, refreshNews } = useApp();
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  
  const filtered = news.filter((n: any) => cat === "All" || n.category === cat);
  const catS: any = { Funding:["#EFF6FF","#1E40AF"], Milestone:["#F0FDF4","#166534"], Policy:["#FFF7ED","#9A3412"], Expansion:["#FDF4FF","#7E22CE"], Ecosystem:["#ECFEFF","#155E75"] };
  const anim = useFadeIn([cat, news]);

  async function handleRefresh() {
    setRefreshing(true);
    await refreshNews();
    setRefreshing(false);
  }

  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:28 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {["All","Funding","Milestone","Policy","Expansion","Ecosystem"].map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ background:cat===c?C.orange:"#fff", color:cat===c?"#fff":C.text, border:`1px solid ${cat===c?C.orange:C.border}`, borderRadius:20, padding:"6px 16px", fontSize:12, fontWeight:cat===c?700:400, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}>{c}</button>
          ))}
        </div>
        <OBtn onClick={handleRefresh} disabled={refreshing} variant="ghost" style={{ fontSize:12, padding:"6px 14px", color:C.orange }}>
          {refreshing ? "Fetching..." : "✨ Refresh with AI"}
        </OBtn>
      </div>
      
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, ...anim }}>
        {filtered.map((n: any) => {
          const [bg, tc] = catS[n.category] || ["#F3F4F6", C.muted];
          return (
            <Card key={n.id} onClick={() => setSel(n)}>
              <div style={{ display:"flex", gap:8, marginBottom:10, alignItems:"center" }}>
                <span style={{ background:bg, color:tc, borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700 }}>{n.category}</span>
                <span style={{ fontSize:11, color:C.muted, marginLeft:"auto" }}>{n.readTime} min read</span>
              </div>
              <div style={{ fontWeight:700, fontSize:14, color:C.text, lineHeight:1.45, marginBottom:8 }}>{n.headline}</div>
              <p style={{ fontSize:12, color:C.muted, lineHeight:1.65, marginBottom:12 }}>{n.summary}</p>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", fontSize:11, color:C.muted }}>
                <span><b>{n.source}</b> · {n.date}</span>
                <span style={{ color:C.orange, fontWeight:600 }}>Read more →</span>
              </div>
            </Card>
          );
        })}
      </div>

      {sel && <NewsModal n={sel} onClose={() => setSel(null)} />}
    </div>
  );
}

