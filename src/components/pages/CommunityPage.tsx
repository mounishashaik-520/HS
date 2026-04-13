
import { useState, useEffect } from "react";
import { C, SC } from "../../constants";
import { useApp } from "../../context/AppContext";
import { Card } from "../SharedUI";
import { CommunityModal } from "../Modals";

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

export function CommunityPage() {
  const { communities } = useApp();
  const [sel, setSel] = useState(null);
  const anim = useFadeIn([]);
  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:28, ...anim }}>
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, marginBottom:6 }}>Communities and Ecosystem Builders</h2>
        <p style={{ fontSize:14, color:C.muted }}>Click any card to learn more and access their website and LinkedIn.</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:24 }}>
        {communities.map((c: any) => (
          <Card key={c.id} style={{ padding:24 }} onClick={() => setSel(c)}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:14, marginBottom:14 }}>
              <div style={{ width:50, height:50, borderRadius:13, background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:22, flexShrink:0 }}>{c.name[0]}</div>
              <div>
                <div style={{ fontWeight:800, fontSize:17, color:C.text, marginBottom:3 }}>{c.name}</div>
                <span style={{ background:"#F3F4F6", color:C.muted, borderRadius:20, padding:"2px 9px", fontSize:11, fontWeight:600 }}>{c.type}</span>
              </div>
            </div>
            <p style={{ fontSize:13, color:C.muted, lineHeight:1.7, marginBottom:14 }}>{c.description}</p>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:16 }}>
              {c.focus.map((f: string) => <span key={f} style={{ background:C.orangeLight, color:C.orange, border:"1px solid #FBD38D", borderRadius:20, padding:"2px 9px", fontSize:11, fontWeight:600 }}>{f}</span>)}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, borderTop:`1px solid ${C.border}`, paddingTop:14, marginBottom:14 }}>
              <div style={{ textAlign:"center", background:"#F9FAFB", borderRadius:10, padding:"10px 0" }}>
                <div style={{ fontSize:26, fontWeight:900, color:c.color }}>{c.members.toLocaleString()}</div>
                <div style={{ fontSize:11, color:C.muted, marginTop:2 }}>Members</div>
              </div>
              <div style={{ textAlign:"center", background:"#F9FAFB", borderRadius:10, padding:"10px 0" }}>
                <div style={{ fontSize:26, fontWeight:900, color:C.cyan }}>{c.eventsHosted}</div>
                <div style={{ fontSize:11, color:C.muted, marginTop:2 }}>Events hosted</div>
              </div>
            </div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:14 }}>{c.location} · Since {c.since}</div>
            <div style={{ display:"flex", gap:10 }}>
              <button style={{ flex:1, background:c.color, color:"#fff", border:"none", borderRadius:9, padding:10, fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }} onClick={e => e.stopPropagation()}>Join Community</button>
              <button onClick={e => { e.stopPropagation(); setSel(c); }} style={{ flex:1, background:"none", border:`1.5px solid ${c.color}`, color:c.color, borderRadius:9, padding:10, fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>View details</button>
            </div>
          </Card>
        ))}
      </div>
      {sel && <CommunityModal c={sel} onClose={() => setSel(null)} />}
    </div>
  );
}
