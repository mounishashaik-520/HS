
import { useState, useEffect } from "react";
import { C, SC, STARTUPS_SEED } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { SectionHead, OBtn, AiBadge, TrendBadge } from "../SharedUI";
import { StartupCard } from "../StartupCard";
import { StartupModal, NewsModal } from "../Modals";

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

function CountUp({ to, suffix = "" }: { to: number, suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let c = 0; const step = Math.max(1, Math.ceil(to / 50));
    const t = setInterval(() => { c += step; if (c >= to) { setV(to); clearInterval(t); } else setV(c); }, 24);
    return () => clearInterval(t);
  }, [to]);
  return <>{v}{suffix}</>;
}

function Ticker({ names }: { names: string[] }) {
  const doubled = [...names, ...names];
  return (
    <div style={{ overflow:"hidden", background:"rgba(255,107,53,0.07)", borderTop:"1px solid rgba(255,107,53,0.12)", borderBottom:"1px solid rgba(255,107,53,0.12)", padding:"10px 0" }}>
      <style>{`
        @keyframes tick { from { transform:translateX(0) } to { transform:translateX(-50%) } }
        @keyframes pulse2 { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        .ti { display:flex; animation:tick 30s linear infinite; width:max-content }
        .ti:hover { animation-play-state:paused }
      `}</style>
      <div className="ti">
        {doubled.map((n, i) => <span key={i} style={{ padding:"0 28px", fontSize:13, fontWeight:500, color:"rgba(255,107,53,0.7)", whiteSpace:"nowrap", borderRight:"1px solid rgba(255,107,53,0.18)" }}>{n}</span>)}
      </div>
    </div>
  );
}

const getRecs = (viewed: any[], startups: any[]) => {
  if (!viewed.length) return startups.filter(s => s.trending).slice(0, 4);
  const sectors = [...new Set(viewed.map(v => startups.find(s => s.id === v.id)?.sector).filter(Boolean))];
  const seen = new Set(viewed.map(v => v.id));
  const recs = startups.filter(s => sectors.includes(s.sector) && !seen.has(s.id));
  return recs.length ? recs.slice(0, 4) : startups.filter(s => !seen.has(s.id)).slice(0, 4);
};

export function HomePage({ setPage }: any) {
  const { user } = useAuth();
  const { startups = [], events = [], jobs = [], communities = [], news = [], viewed = [], trackView, loading, error } = useApp();
  const [sel, setSel] = useState(null);
  const [selNews, setSelNews] = useState(null);
  const anim = useFadeIn([user?.id]);

  const name = user?.user_metadata?.full_name || user?.name || user?.email || "User";
  const role = user?.user_metadata?.role || user?.role || "explorer";

  if (loading) return <div style={{ padding:40, textAlign:"center", color:C.muted }}>Loading ecosystem data...</div>;

  if (error) return (
    <div style={{ padding:40, textAlign:"center" }}>
      <div style={{ background:"#FEF2F2", border:"1px solid #FCA5A5", borderRadius:12, padding:24, maxWidth:500, margin:"0 auto" }}>
        <h2 style={{ color:"#991B1B", fontWeight:800, marginBottom:8 }}>Connection Error</h2>
        <p style={{ color:"#B91C1C", fontSize:14, marginBottom:16 }}>{error}</p>
        <OBtn onClick={() => window.location.reload()}>Retry Connection</OBtn>
      </div>
    </div>
  );

  const sList = startups || [];
  const vList = viewed || [];
  const eList = events || [];
  const jList = jobs || [];
  const cList = communities || [];
  const nList = news || [];

  const recs = getRecs(vList, sList);
  const trending = sList.filter((s: any) => s.trending);
  const recentItems = vList.slice(0, 4).map(v => sList.find((s: any) => s.id === v.id)).filter(Boolean);

  const stats = [
    { v: sList.length, s: "", l: "Product startups" },
    { v: new Set(sList.map((s: any) => s.sector)).size, s: "", l: "Sectors covered" },
    { v: eList.length, s: "", l: "Events this month" },
    { v: jList.length, s: "+", l: "Open roles" }
  ];

  function pick(s: any) { trackView(s.id); setSel(s); }

  const sectorGroups = Object.entries(
    sList.reduce((acc: any, s: any) => {
      acc[s.sector] = (acc[s.sector] || 0) + 1;
      return acc;
    }, {})
  ).map(([sector, count]: [string, any]) => ({
    sector,
    count,
    desc: SC[sector as keyof typeof SC]?.desc || "Ecosystem segment"
  }));

  return (
    <div style={anim}>
      {/* HERO */}
      <div style={{ background:C.navy, padding:"76px 40px 64px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(255,107,53,0.1) 1px, transparent 1px)", backgroundSize:"36px 36px" }} />
        <div style={{ position:"absolute", top:-100, right:-100, width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-80, left:-80, width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(0,180,216,0.08) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"relative", maxWidth:780, margin:"0 auto", textAlign:"center" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(255,107,53,0.15)", border:"1px solid rgba(255,107,53,0.35)", borderRadius:20, padding:"5px 14px", fontSize:12, color:C.orange, fontWeight:700, marginBottom:24 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:C.orange, display:"inline-block", animation:"pulse2 1.8s ease-in-out infinite" }} />
            Welcome back, {name.split(" ")[0]}
          </div>
          <h1 style={{ fontSize:50, fontWeight:900, color:"#fff", lineHeight:1.12, marginBottom:16, letterSpacing:-2 }}>
            Your personalized{" "}
            <span style={{ color:C.orange, position:"relative" }}>
              dashboard
              <span style={{ position:"absolute", bottom:-4, left:0, right:0, height:3, background:`linear-gradient(90deg, ${C.orange}, transparent)`, borderRadius:2 }} />
            </span>
          </h1>
          <p style={{ fontSize:16, color:"rgba(255,255,255,0.6)", maxWidth:500, margin:"0 auto 32px", lineHeight:1.75 }}>
            {role === "contributor"
              ? "Share startups, jobs and events with the entire Hyderabad ecosystem."
              : `Discover ${sList.length} product startups across ${new Set(sList.map((s: any) => s.sector)).size} sectors, join communities, attend events, and get hired.`}
          </p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <OBtn onClick={() => setPage("Startups")} style={{ padding:"13px 28px", fontSize:15 }}>Explore Startups</OBtn>
            {role === "contributor"
              ? <OBtn variant="ghost" onClick={() => setPage("Submit")} style={{ color:"#fff", borderColor:"rgba(255,255,255,0.3)", padding:"13px 28px", fontSize:15 }}>+ Submit Content</OBtn>
              : <button onClick={() => setPage("Events")} style={{ background:"rgba(0,180,216,0.1)", color:C.cyan, border:"1px solid rgba(0,180,216,0.3)", borderRadius:10, padding:"13px 26px", fontWeight:600, fontSize:15, cursor:"pointer", fontFamily:"inherit" }}>Upcoming Events</button>}
          </div>
        </div>
      </div>

      <Ticker names={sList.map((s: any) => s.name)} />

      {/* STATS */}
      <div style={{ background:C.navyLight, padding:"28px 40px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", maxWidth:760, margin:"0 auto" }}>
          {stats.map((x, i) => (
            <div key={x.l} style={{ textAlign:"center", padding:"0 20px", borderRight:i<3?"1px solid rgba(255,255,255,0.08)":"none" }}>
              <div style={{ fontSize:32, fontWeight:900, color:C.orange, lineHeight:1 }}><CountUp to={x.v} suffix={x.s} /></div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.45)", marginTop:4 }}>{x.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"48px 40px", background:C.bg }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>

          {/* PERSONALIZED SECTIONS (logged in) */}
          {user && recentItems.length > 0 && (
            <div style={{ marginBottom:48 }}>
              <SectionHead badge="Your activity" title="Recently viewed" action="View all" onAction={() => setPage("Dashboard")} />
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
                {recentItems.map((s: any) => <StartupCard key={s.id} s={s} onSelect={pick} compact />)}
              </div>
            </div>
          )}

          {user && (
            <div style={{ marginBottom:48 }}>
              <SectionHead badge="AI Recommendations" title="Recommended for you" action="Explore all" onAction={() => setPage("Startups")} />
              {vList.length > 0 ? (
                <div style={{ background:"linear-gradient(135deg,#f5f3ff,#ede9fe)", borderRadius:12, padding:"10px 16px", marginBottom:16, display:"flex", alignItems:"center", gap:10, fontSize:13, color:"#5b21b6" }}>
                  <AiBadge /> Based on sectors you have explored — showing similar startups
                </div>
              ) : (
                <div style={{ background:C.orangeLight, borderRadius:12, padding:"10px 16px", marginBottom:16, fontSize:13, color:C.orange }}>
                  View some startups and we will personalise your recommendations
                </div>
              )}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
                {recs.map((s: any) => <StartupCard key={s.id} s={s} onSelect={pick} />)}
              </div>
            </div>
          )}

          {/* TRENDING */}
          <div style={{ marginBottom:48 }}>
            <SectionHead badge="Trending in Hyderabad" title="Hot right now" action="View all startups" onAction={() => setPage("Startups")} />
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
              {trending.slice(0, 3).map((s: any) => <StartupCard key={s.id} s={s} onSelect={pick} />)}
            </div>
          </div>

          {/* NEWS PREVIEW */}
          {nList.length > 0 && (
            <div style={{ marginBottom:48 }}>
              <SectionHead badge="Latest news" title="Ecosystem updates" action="Read all news" onAction={() => setPage("News")} />
              <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
                {nList.slice(0, 2).map((n: any) => (
                  <div key={n.id} onClick={() => setSelNews(n)} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:16, padding:20, cursor:"pointer", transition:"all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor=C.orange}
                    onMouseLeave={e => e.currentTarget.style.borderColor=C.border}>
                    <div style={{ display:"inline-block", background:C.orangeLight, color:C.orange, borderRadius:20, padding:"2px 10px", fontSize:10, fontWeight:700, marginBottom:10 }}>{n.category}</div>
                    <div style={{ fontWeight:700, fontSize:14, color:C.text, lineHeight:1.4, marginBottom:8 }}>{n.headline}</div>
                    <div style={{ fontSize:12, color:C.muted }}>{n.source} · {n.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTOR GRID */}
          <div style={{ marginBottom:48 }}>
            <SectionHead badge="8 sectors" title="Explore by sector" action="All startups" onAction={() => setPage("Startups")} />
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
              {sectorGroups.map(({ sector, count, desc }) => {
                const sc = SC[sector as keyof typeof SC] || { border: C.border, dot: C.muted };
                return (
                  <div key={sector} onClick={() => setPage("Startups")}
                    style={{ background:"#fff", border:`1.5px solid ${sc.border}`, borderRadius:16, padding:"20px 16px", cursor:"pointer", transition:"all 0.2s", position:"relative", overflow:"hidden" }}
                    onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 10px 28px ${sc.border}66`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}>
                    <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:sc.dot }} />
                    <div style={{ fontWeight:800, fontSize:13, color:C.text, marginBottom:3, marginTop:4 }}>{sector}</div>
                    <div style={{ fontSize:11, color:C.muted, marginBottom:10 }}>{desc}</div>
                    <div style={{ fontSize:26, fontWeight:900, color:sc.dot }}>{count}</div>
                    <div style={{ fontSize:11, color:C.muted }}>startups</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COMMUNITIES */}
          {cList.length > 0 && (
            <div style={{ marginBottom:48 }}>
              <SectionHead badge="Communities" title="Join the conversation" action="View all" onAction={() => setPage("Communities")} />
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
                {cList.slice(0, 3).map((c: any) => (
                  <div key={c.id} onClick={() => setPage("Communities")} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:16, padding:20, cursor:"pointer", transition:"all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor=c.color}
                    onMouseLeave={e => e.currentTarget.style.borderColor=C.border}>
                    <div style={{ width:40, height:40, borderRadius:10, background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:18, marginBottom:12 }}>{c.name[0]}</div>
                    <div style={{ fontWeight:700, fontSize:14, color:C.text, marginBottom:4 }}>{c.name}</div>
                    <div style={{ fontSize:12, color:C.muted }}>{c.members.toLocaleString()} members</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENT SPOTLIGHT */}
          <div style={{ marginBottom:48 }}>
            <SectionHead badge="Next up" title="Upcoming event spotlight" action="All events" onAction={() => setPage("Events")} />
            <div style={{ background:C.navy, borderRadius:20, padding:"28px 32px", display:"flex", alignItems:"center", gap:32, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-60, right:-60, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,107,53,0.1) 0%, transparent 70%)" }} />
              <div style={{ flex:1, position:"relative" }}>
                <div style={{ display:"flex", gap:8, marginBottom:12 }}>
                  <span style={{ background:"rgba(255,107,53,0.2)", color:C.orange, borderRadius:20, padding:"3px 12px", fontSize:11, fontWeight:700 }}>Conference</span>
                  <span style={{ background:"rgba(255,107,53,0.15)", color:C.orange, borderRadius:20, padding:"3px 12px", fontSize:11, fontWeight:700 }}>Rs 999</span>
                </div>
                <div style={{ fontSize:22, fontWeight:800, color:"#fff", marginBottom:8 }}>Hyderabad Startup Summit 2026</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.55)", marginBottom:4 }}>Apr 12, 2026 · 9:00 AM</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.55)", marginBottom:18 }}>T-Hub Phase 2, HITEC City · 1,200 going</div>
                <OBtn onClick={() => setPage("Events")} style={{ padding:"10px 22px" }}>RSVP Now</OBtn>
              </div>
              <div style={{ width:160, flexShrink:0, textAlign:"center" }}>
                <div style={{ width:110, height:110, borderRadius:"50%", border:"3px solid rgba(255,107,53,0.3)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", margin:"0 auto 10px", background:"rgba(255,107,53,0.08)" }}>
                  <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>April</div>
                  <div style={{ fontSize:40, fontWeight:900, color:C.orange, lineHeight:1 }}>12</div>
                </div>
                <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>T-Hub</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {sel && <StartupModal s={sel} onClose={() => setSel(null)} />}
      {selNews && <NewsModal n={selNews} onClose={() => setSelNews(null)} />}
    </div>
  );
}
