
import { useState, useEffect } from "react";
import { C } from "../../constants";
import { useApp } from "../../context/AppContext";
import { Card, OBtn, TrendBadge } from "../SharedUI";
import { EventModal } from "../Modals";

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

export function EventsPage() {
  const { events } = useApp();
  const [filter, setFilter] = useState("All");
  const [sel, setSel] = useState(null);
  const filtered = events.filter((e: any) => filter === "All" || e.type === filter);
  const venues = ["T-Hub","HICC","Novotel HITEC City","IIIT Hyderabad","IIT Hyderabad"];
  const anim = useFadeIn([filter]);
  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:28 }}>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:12 }}>
        {venues.map(v => <span key={v} style={{ background:C.navyLight, color:"rgba(255,255,255,0.65)", borderRadius:20, padding:"4px 12px", fontSize:11 }}>{v}</span>)}
      </div>
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", margin:"14px 0 22px" }}>
        {["All","Conference","Meetup","Workshop","Demo Day","Hackathon","Networking"].map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{ background:filter===t?C.orange:"#fff", color:filter===t?"#fff":C.text, border:`1px solid ${filter===t?C.orange:C.border}`, borderRadius:20, padding:"6px 16px", fontSize:12, fontWeight:filter===t?700:400, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}>{t}</button>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, ...anim }}>
        {filtered.map((ev: any) => (
          <Card key={ev.id} onClick={() => setSel(ev)} style={{ cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
              <span style={{ background:ev.isFree?"#F0FDF4":C.orangeLight, color:ev.isFree?"#166534":C.orange, border:`1px solid ${ev.isFree?"#86EFAC":"#FBD38D"}`, borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700 }}>{ev.isFree?"Free":`Rs ${ev.price}`}</span>
              <div style={{ display:"flex", gap:6 }}>
                {ev.trending && <TrendBadge />}
                <span style={{ background:"#F3F4F6", color:C.muted, borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600 }}>{ev.type}</span>
              </div>
            </div>
            <div style={{ fontWeight:700, fontSize:15, color:C.text, marginBottom:6 }}>{ev.title}</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>{ev.date} · {ev.time}</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>{ev.venue}, {ev.area} · By <b style={{ color:C.text }}>{ev.organiser}</b></div>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:14 }}>
              {ev.tags.map((t: string) => <span key={t} style={{ background:C.orangeLight, color:C.orange, borderRadius:20, padding:"2px 9px", fontSize:11, fontWeight:600 }}>{t}</span>)}
            </div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <span style={{ fontSize:12, color:C.muted }}>{ev.attendees} going</span>
              <OBtn style={{ padding:"7px 18px", fontSize:12 }}>RSVP</OBtn>
            </div>
          </Card>
        ))}
      </div>
      {sel && <EventModal ev={sel} onClose={() => setSel(null)} />}
    </div>
  );
}
