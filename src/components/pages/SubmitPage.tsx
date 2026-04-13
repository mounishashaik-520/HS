
import { useState, useEffect } from "react";
import { C, SECTORS, STC } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { FInput, FSelect, FTextarea, OBtn } from "../SharedUI";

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

export function SubmitPage({ setPage }: any) {
  const { user } = useAuth();
  const { addPost } = useApp();
  const [tab, setTab] = useState("startup");
  const [done, setDone] = useState(false);

  // Startup form state
  const [sName, setSName] = useState(""); const [sPitch, setSPitch] = useState(""); const [sSector, setSSector] = useState("AI/ML"); const [sStage, setSStage] = useState("Seed"); const [sLoc, setSLoc] = useState(""); const [sWeb, setSWeb] = useState(""); const [sDesc, setSDesc] = useState(""); const [sFounder, setSFounder] = useState(""); const [sHiring, setSHiring] = useState("Yes");
  // Job form state
  const [jTitle, setJTitle] = useState(""); const [jCo, setJCo] = useState(""); const [jMode, setJMode] = useState("Hybrid"); const [jMin, setJMin] = useState(""); const [jMax, setJMax] = useState(""); const [jSkills, setJSkills] = useState(""); const [jWa, setJWa] = useState("");
  // Event form state
  const [eTitle, setETitle] = useState(""); const [eDate, setEDate] = useState(""); const [eVenue, setEVenue] = useState(""); const [eArea, setEArea] = useState(""); const [eType, setEType] = useState("Meetup"); const [eFree, setEFree] = useState("Yes"); const [ePrice, setEPrice] = useState("");

  const anim = useFadeIn([tab]);

  if (!user) return (
    <div style={{ minHeight:"calc(100vh - 58px)", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg, padding:40 }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:48, marginBottom:16 }}>🔒</div>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, marginBottom:8 }}>Sign in to submit content</h2>
        <OBtn onClick={() => setPage("Login")}>Sign in</OBtn>
      </div>
    </div>
  );

  if (done) return (
    <div style={{ minHeight:"calc(100vh - 58px)", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg }}>
      <div style={{ textAlign:"center", padding:40 }}>
        <div style={{ width:72, height:72, background:"linear-gradient(135deg,#F0FDF4,#DCFCE7)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", fontSize:32 }}>✓</div>
        <h2 style={{ fontSize:26, fontWeight:900, color:C.text, marginBottom:8 }}>Submitted successfully!</h2>
        <p style={{ color:C.muted, marginBottom:24, fontSize:15 }}>Your submission is now live on HydStartup.</p>
        <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
          <OBtn onClick={() => setDone(false)}>Submit another</OBtn>
          {user.role === "contributor" && <OBtn variant="ghost" onClick={() => setPage("MyPosts")}>View my posts</OBtn>}
        </div>
      </div>
    </div>
  );

  function submit() {
    if (tab === "startup") {
      if (!sName || !sPitch) return;
      addPost({ id:`p_${Date.now()}`, postType:"startup", name:sName, pitch:sPitch, sector:sSector, stage:sStage, location:sLoc, website:sWeb, description:sDesc, founders:sFounder, isHiring:sHiring==="Yes", color:"#FF6B35", aiSummary:null, trending:false, userId:user.id, createdAt:Date.now() });
    } else if (tab === "job") {
      if (!jTitle || !jCo) return;
      addPost({ id:`p_${Date.now()}`, postType:"job", title:jTitle, company:jCo, mode:jMode, salMin:parseInt(jMin)||0, salMax:parseInt(jMax)||0, skills:jSkills.split(",").map(s => s.trim()).filter(Boolean), wa:jWa, sector:"General", userId:user.id, createdAt:Date.now() });
    } else {
      if (!eTitle || !eDate) return;
      addPost({ id:`p_${Date.now()}`, postType:"event", title:eTitle, date:eDate, venue:eVenue, area:eArea, organiser:user.name, type:eType, isFree:eFree==="Yes", price:parseInt(ePrice)||0, attendees:0, tags:[eType], trending:false, userId:user.id, createdAt:Date.now() });
    }
    setDone(true);
  }

  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:32 }}>
      <div style={{ maxWidth:580, margin:"0 auto" }}>
        <div style={{ marginBottom:28 }}>
          <h1 style={{ fontSize:26, fontWeight:900, color:C.text, margin:"0 0 6px", letterSpacing:-0.5 }}>Add to HydStartup</h1>
          <p style={{ color:C.muted, fontSize:14, margin:0 }}>Share with the Hyderabad startup ecosystem</p>
        </div>
        <div style={{ display:"flex", gap:8, marginBottom:24 }}>
          {[["startup","Startup"],["job","Job"],["event","Event"]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ background:tab===id?C.orange:"#fff", color:tab===id?"#fff":C.text, border:`1px solid ${tab===id?C.orange:C.border}`, borderRadius:20, padding:"8px 20px", fontSize:13, fontWeight:tab===id?700:400, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" }}>{label}</button>
          ))}
        </div>
        <div style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:20, padding:28, ...anim }}>
          {tab === "startup" && <>
            <FInput label="Company name" value={sName} onChange={setSName} placeholder="e.g. Acme AI" required />
            <FInput label="One-line pitch" value={sPitch} onChange={setSPitch} placeholder="What does your startup do?" required />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <FSelect label="Sector" value={sSector} onChange={setSSector} options={SECTORS.filter(s => s !== "All")} />
              <FSelect label="Stage" value={sStage} onChange={setSStage} options={Object.keys(STC)} />
            </div>
            <FInput label="Location in Hyderabad" value={sLoc} onChange={setSLoc} placeholder="e.g. HITEC City, Gachibowli" />
            <FInput label="Website" value={sWeb} onChange={setSWeb} placeholder="https://yoursite.com" />
            <FTextarea label="Description" value={sDesc} onChange={setSDesc} placeholder="Tell us more about your startup..." />
            <FInput label="Founder name" value={sFounder} onChange={setSFounder} placeholder="Your name" />
            <FSelect label="Currently hiring?" value={sHiring} onChange={setSHiring} options={["Yes","No"]} />
          </>}
          {tab === "job" && <>
            <FInput label="Job title" value={jTitle} onChange={setJTitle} placeholder="e.g. Senior React Developer" required />
            <FInput label="Company" value={jCo} onChange={setJCo} placeholder="Your startup name" required />
            <FSelect label="Work mode" value={jMode} onChange={setJMode} options={["Remote","Hybrid","On-site"]} />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <FInput label="Min salary (LPA)" type="number" value={jMin} onChange={setJMin} placeholder="12" />
              <FInput label="Max salary (LPA)" type="number" value={jMax} onChange={setJMax} placeholder="20" />
            </div>
            <FInput label="Key skills (comma separated)" value={jSkills} onChange={setJSkills} placeholder="React, TypeScript, Node.js" />
            <FInput label="WhatsApp number" value={jWa} onChange={setJWa} placeholder="91XXXXXXXXXX" />
          </>}
          {tab === "event" && <>
            <FInput label="Event name" value={eTitle} onChange={setETitle} placeholder="e.g. HYD Founders Meetup" required />
            <FInput label="Date" type="date" value={eDate} onChange={setEDate} required />
            <FInput label="Venue name" value={eVenue} onChange={setEVenue} placeholder="e.g. T-Hub Phase 2" />
            <FInput label="Area" value={eArea} onChange={setEArea} placeholder="e.g. HITEC City" />
            <FSelect label="Event type" value={eType} onChange={setEType} options={["Meetup","Workshop","Conference","Demo Day","Hackathon","Networking"]} />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <FSelect label="Free or Paid?" value={eFree} onChange={setEFree} options={["Yes","No"]} />
              <FInput label="Price (Rs)" type="number" value={ePrice} onChange={setEPrice} placeholder="0 if free" />
            </div>
          </>}
          <OBtn onClick={submit} style={{ width:"100%", marginTop:8, padding:14, fontSize:14 }}>Submit</OBtn>
        </div>
      </div>
    </div>
  );
}
