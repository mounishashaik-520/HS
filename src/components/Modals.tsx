
import { useEffect, useState } from "react";
import { C, SC } from "../constants";
import { SectorPill, StagePill, AiBadge, TrendBadge, OBtn } from "./SharedUI";
import { useApp } from "../context/AppContext";

export function StartupModal({ s: initialS, onClose }: any) {
  const { generateSummary, startups } = useApp();
  const [genLoading, setGenLoading] = useState(false);
  
  // Find the latest version of this startup in the global state
  const s = startups.find((item: any) => String(item.id) === String(initialS.id)) || initialS;
  
  const sc = SC[s.sector as keyof typeof SC] || { dot:"#9CA3AF" };
  
  async function handleGen() {
    setGenLoading(true);
    await generateSummary(s);
    setGenLoading(false);
  }

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, width:"100%", maxWidth:560, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(0,0,0,0.28)" }}>
        <div style={{ background:C.navy, borderRadius:"20px 20px 0 0", padding:"28px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(255,107,53,0.08) 1px, transparent 1px)", backgroundSize:"24px 24px" }} />
          <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:sc.dot }} />
          <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.12)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:"#fff", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center", zIndex:1 }}>×</button>
          <div style={{ position:"relative", display:"flex", gap:16, alignItems:"flex-start" }}>
            <div style={{ width:60, height:60, borderRadius:14, background:s.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:26, flexShrink:0 }}>{s.name[0]}</div>
            <div>
              <div style={{ fontWeight:900, fontSize:22, color:"#fff", marginBottom:4 }}>{s.name}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.55)", marginBottom:10 }}>{s.location} · Team of {s.team}</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                <SectorPill sector={s.sector} />
                <StagePill stage={s.stage} />
                {s.isHiring && <span style={{ background:"rgba(34,197,94,0.18)", color:"#4ADE80", border:"1px solid rgba(34,197,94,0.3)", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700 }}>Hiring</span>}
                {s.trending && <TrendBadge />}
              </div>
            </div>
          </div>
        </div>
        <div style={{ padding:28 }}>
          {s.aiSummary ? (
            <div style={{ background:"linear-gradient(135deg,#f5f3ff,#ede9fe)", border:"1px solid #c4b5fd", borderRadius:12, padding:"12px 16px", marginBottom:20, display:"flex", gap:10, alignItems:"flex-start" }}>
              <AiBadge />
              <p style={{ fontSize:13, color:"#5b21b6", margin:0, lineHeight:1.6 }}>{s.aiSummary}</p>
            </div>
          ) : (
            <div style={{ background:"#F9FAFB", border:`1px dashed ${C.border}`, borderRadius:12, padding:"16px", marginBottom:20, textAlign:"center" }}>
              <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>No AI summary available for this startup.</div>
              <OBtn onClick={handleGen} disabled={genLoading} style={{ fontSize:12, padding:"6px 16px" }}>
                {genLoading ? "Generating..." : "✨ Generate AI Summary"}
              </OBtn>
            </div>
          )}
          <div style={{ marginBottom:20 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>About</div>
            <p style={{ fontSize:14, color:C.text, lineHeight:1.75, margin:0 }}>{s.description}</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:22 }}>
            {[{l:"Founders",v:s.founders},{l:"Funding",v:s.funding},{l:"Team size",v:s.team},{l:"Sector",v:s.sector}].map(({l,v}) => (
              <div key={l} style={{ background:"#F9FAFB", borderRadius:10, padding:"12px 14px" }}>
                <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:0.8, marginBottom:4 }}>{l}</div>
                <div style={{ fontSize:13, fontWeight:600, color:C.text }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <a href={s.website} target="_blank" rel="noreferrer" style={{ flex:1, display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8, background:C.orange, color:"#fff", borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:13, textDecoration:"none" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              Official Website
            </a>
            <a href={s.linkedin} target="_blank" rel="noreferrer" style={{ flex:1, display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8, background:"#0A66C2", color:"#fff", borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:13, textDecoration:"none" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
          </div>
          <p style={{ fontSize:11, color:C.muted, textAlign:"center", marginTop:14, marginBottom:0 }}>Press Esc or click outside to close</p>
        </div>
      </div>
    </div>
  );
}

export function CommunityModal({ c, onClose }: any) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, width:"100%", maxWidth:520, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(0,0,0,0.28)" }}>
        <div style={{ background:C.navy, borderRadius:"20px 20px 0 0", padding:"28px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:c.color }} />
          <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.12)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:"#fff", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
          <div style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
            <div style={{ width:60, height:60, borderRadius:14, background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:26, flexShrink:0 }}>{c.name[0]}</div>
            <div>
              <div style={{ fontWeight:900, fontSize:22, color:"#fff", marginBottom:4 }}>{c.name}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.55)", marginBottom:10 }}>{c.location} · Since {c.since}</div>
              <span style={{ background:"rgba(255,255,255,0.12)", color:"rgba(255,255,255,0.85)", border:"1px solid rgba(255,255,255,0.2)", borderRadius:20, padding:"2px 12px", fontSize:11, fontWeight:600 }}>{c.type}</span>
            </div>
          </div>
        </div>
        <div style={{ padding:28 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:16, textAlign:"center" }}>
              <div style={{ fontSize:32, fontWeight:900, color:c.color }}>{c.members.toLocaleString()}</div>
              <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>Members</div>
            </div>
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:16, textAlign:"center" }}>
              <div style={{ fontSize:32, fontWeight:900, color:C.cyan }}>{c.eventsHosted}</div>
              <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>Events hosted</div>
            </div>
          </div>
          <div style={{ marginBottom:18 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>About</div>
            <p style={{ fontSize:14, color:C.text, lineHeight:1.75, margin:0 }}>{c.description}</p>
          </div>
          <div style={{ marginBottom:18 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Highlights</div>
            <div style={{ background:"#F9FAFB", borderRadius:10, padding:"12px 14px", fontSize:13, color:C.text }}>{c.highlights}</div>
          </div>
          <div style={{ marginBottom:22 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Who it is for</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {c.focus.map((f: string) => <span key={f} style={{ background:C.orangeLight, color:C.orange, border:"1px solid #FBD38D", borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:600 }}>{f}</span>)}
            </div>
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <a href={c.website} target="_blank" rel="noreferrer" style={{ flex:1, display:"inline-flex", alignItems:"center", justifyContent:"center", background:c.color, color:"#fff", borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:13, textDecoration:"none" }}>Official Website</a>
            <a href={c.linkedin} target="_blank" rel="noreferrer" style={{ flex:1, display:"inline-flex", alignItems:"center", justifyContent:"center", background:"#0A66C2", color:"#fff", borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:13, textDecoration:"none" }}>LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewsModal({ n, onClose }: any) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, width:"100%", maxWidth:640, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(0,0,0,0.28)" }}>
        <div style={{ background:C.navy, padding:32, position:"relative" }}>
          <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.12)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:"#fff", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
          <div style={{ display:"inline-block", background:C.orangeLight, color:C.orange, borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:700, marginBottom:12 }}>{n.category}</div>
          <h2 style={{ fontSize:24, fontWeight:900, color:"#fff", margin:0, lineHeight:1.3 }}>{n.headline}</h2>
          <div style={{ marginTop:16, fontSize:13, color:"rgba(255,255,255,0.5)" }}>
            <b>{n.source}</b> · {n.date} · {n.readTime} min read
          </div>
        </div>
        <div style={{ padding:32 }}>
          <p style={{ fontSize:16, color:C.text, lineHeight:1.8, margin:0, whiteSpace:"pre-wrap", fontWeight:500 }}>
            {n.summary}
          </p>
          <div style={{ marginTop:20, fontSize:15, color:C.text, lineHeight:1.7, opacity:0.85 }}>
            {n.content}
          </div>
          
          <div style={{ marginTop:32, display:"flex", gap:12 }}>
            {n.linkedin && (
              <a href={n.linkedin} target="_blank" rel="noreferrer" style={{ flex:1, display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8, background:"#0A66C2", color:"#fff", borderRadius:10, padding:"12px 20px", fontWeight:700, fontSize:14, textDecoration:"none" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                View on LinkedIn
              </a>
            )}
          </div>

          <div style={{ marginTop:32, paddingTop:24, borderTop:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontSize:12, color:C.muted }}>Share this article</div>
            <div style={{ display:"flex", gap:10 }}>
              {["Twitter","LinkedIn","Copy"].map(t => (
                <button key={t} style={{ background:"#F9FAFB", border:`1px solid ${C.border}`, borderRadius:8, padding:"6px 12px", fontSize:12, color:C.text, fontWeight:600, cursor:"pointer" }}>{t}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventModal({ ev, onClose }: any) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, width:"100%", maxWidth:520, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(0,0,0,0.28)" }}>
        <div style={{ background:C.navy, padding:32, position:"relative" }}>
          <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.12)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:"#fff", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
          <div style={{ display:"inline-block", background:ev.isFree?"rgba(34,197,94,0.2)":"rgba(255,107,53,0.2)", color:ev.isFree?"#4ADE80":C.orange, borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:700, marginBottom:12 }}>{ev.isFree?"Free Event":`Rs ${ev.price}`}</div>
          <h2 style={{ fontSize:24, fontWeight:900, color:"#fff", margin:0, lineHeight:1.3 }}>{ev.title}</h2>
          <div style={{ marginTop:16, fontSize:14, color:"rgba(255,255,255,0.6)" }}>
            {ev.date} · {ev.time}
          </div>
        </div>
        <div style={{ padding:32 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:24 }}>
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:16 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Venue</div>
              <div style={{ fontSize:14, fontWeight:700, color:C.text }}>{ev.venue}</div>
              <div style={{ fontSize:12, color:C.muted }}>{ev.area}</div>
            </div>
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:16 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Organiser</div>
              <div style={{ fontSize:14, fontWeight:700, color:C.text }}>{ev.organiser}</div>
              <div style={{ fontSize:12, color:C.muted }}>{ev.type}</div>
            </div>
          </div>
          <div style={{ marginBottom:24 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>About this event</div>
            <p style={{ fontSize:14, color:C.text, lineHeight:1.7, margin:0 }}>Join us for this {ev.type.toLowerCase()} in the heart of Hyderabad. Network with founders, investors, and ecosystem builders.</p>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:32 }}>
            {ev.tags.map((t: string) => <span key={t} style={{ background:C.orangeLight, color:C.orange, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:600 }}>{t}</span>)}
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:C.navyLight, borderRadius:14, padding:"16px 20px" }}>
            <div style={{ color:"#fff" }}>
              <div style={{ fontSize:18, fontWeight:900 }}>{ev.attendees}</div>
              <div style={{ fontSize:11, opacity:0.6 }}>Attendees</div>
            </div>
            <OBtn style={{ padding:"12px 28px" }}>Register Now</OBtn>
          </div>
        </div>
      </div>
    </div>
  );
}

export function JobModal({ j, onClose }: any) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, width:"100%", maxWidth:520, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 32px 80px rgba(0,0,0,0.28)" }}>
        <div style={{ background:C.navy, padding:32, position:"relative" }}>
          <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.12)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:"#fff", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
          <div style={{ display:"inline-block", background:"rgba(0,180,216,0.2)", color:C.cyan, borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:700, marginBottom:12 }}>{j.mode} · {j.exp}</div>
          <h2 style={{ fontSize:24, fontWeight:900, color:"#fff", margin:0, lineHeight:1.3 }}>{j.title}</h2>
          <div style={{ marginTop:16, fontSize:16, color:C.orange, fontWeight:700 }}>
            {j.company}
          </div>
        </div>
        <div style={{ padding:32 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:24 }}>
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:16 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Salary Range</div>
              <div style={{ fontSize:15, fontWeight:800, color:C.text }}>Rs {j.salMin} - {j.salMax} LPA</div>
            </div>
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:16 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Location</div>
              <div style={{ fontSize:15, fontWeight:800, color:C.text }}>Hyderabad</div>
              <div style={{ fontSize:12, color:C.muted }}>{j.mode}</div>
            </div>
          </div>
          <div style={{ marginBottom:24 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Job Description</div>
            <p style={{ fontSize:14, color:C.text, lineHeight:1.7, margin:0 }}>We are looking for a talented {j.title} to join our growing team at {j.company}. You will be working on cutting-edge technologies in the {j.sector} sector.</p>
          </div>
          <div style={{ marginBottom:32 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Required Skills</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {j.skills.map((s: string) => <span key={s} style={{ background:"#F3F4F6", color:C.text, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:600 }}>{s}</span>)}
            </div>
          </div>
          <a href={`https://wa.me/${j.wa}`} target="_blank" rel="noreferrer" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, background:"#25D366", color:"#fff", borderRadius:12, padding:"14px 20px", fontWeight:800, fontSize:15, textDecoration:"none", transition:"transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform="scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Apply via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

