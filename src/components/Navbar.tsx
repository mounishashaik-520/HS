
import { useState, useEffect, useRef } from "react";
import { C } from "../constants";
import { useAuth } from "../context/AuthContext";

const initials = (name: string) => {
  if (!name) return "??";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || (parts.length === 1 && !parts[0])) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export function Navbar({ page, setPage }: any) {
  const { user, logout } = useAuth();
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const name = user?.user_metadata?.full_name || user?.name || user?.email || "User";
  const role = user?.user_metadata?.role || user?.role || "explorer";

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setMenu(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const links = ["Home","Startups","Community","Events","Jobs","News"];

  return (
    <nav style={{ background:C.navy, padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:58, position:"sticky", top:0, zIndex:500, boxShadow:"0 2px 20px rgba(0,0,0,0.35)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }} onClick={() => setPage("Home")}>
        <div style={{ width:34, height:34, background:C.orange, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:16, color:"#fff" }}>HS</div>
        <span style={{ color:"#fff", fontWeight:800, fontSize:16, letterSpacing:-0.5 }}>HydStartup</span>
      </div>

      <div style={{ display:"flex", gap:1 }}>
        {links.map(l => (
          <button key={l} onClick={() => setPage(l)} style={{ background:"none", border:"none", borderBottom:`2px solid ${page===l?C.orange:"transparent"}`, color:page===l?C.orange:"rgba(255,255,255,0.58)", fontWeight:page===l?700:400, fontSize:13, padding:"6px 11px", cursor:"pointer", transition:"all 0.15s", fontFamily:"inherit" }}>{l}</button>
        ))}
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        {user ? (
          <div style={{ position:"relative" }} ref={ref}>
            <div onClick={() => setMenu(!menu)} style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", background:"rgba(255,255,255,0.08)", borderRadius:30, padding:"5px 12px 5px 5px" }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:C.orange, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:11 }}>{initials(name)}</div>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:"#fff", lineHeight:1.2 }}>{name.split(" ")[0]}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.5)", textTransform:"capitalize" }}>{role}</div>
              </div>
              <span style={{ color:"rgba(255,255,255,0.5)", fontSize:10 }}>▾</span>
            </div>
            {menu && (
              <div style={{ position:"absolute", right:0, top:"calc(100% + 8px)", background:"#fff", borderRadius:14, boxShadow:"0 8px 32px rgba(0,0,0,0.15)", border:`1px solid ${C.border}`, minWidth:180, zIndex:600, overflow:"hidden" }}>
                <div style={{ padding:"14px 16px 10px", borderBottom:`1px solid ${C.border}` }}>
                  <div style={{ fontSize:13, fontWeight:700, color:C.text }}>{name}</div>
                  <div style={{ fontSize:11, color:C.muted }}>{user.email}</div>
                  <div style={{ marginTop:6, display:"inline-block", background:role==="contributor"?C.orangeLight:"#EFF6FF", color:role==="contributor"?C.orange:"#1E40AF", borderRadius:20, padding:"2px 9px", fontSize:10, fontWeight:700, textTransform:"capitalize" }}>{role}</div>
                </div>
                <button onClick={() => { setPage("Dashboard"); setMenu(false); }} style={{ display:"block", width:"100%", textAlign:"left", padding:"10px 16px", background:"none", border:"none", fontSize:13, color:C.text, cursor:"pointer", fontFamily:"inherit" }}>My Activity</button>
                {role === "contributor" && <button onClick={() => { setPage("MyPosts"); setMenu(false); }} style={{ display:"block", width:"100%", textAlign:"left", padding:"10px 16px", background:"none", border:"none", fontSize:13, color:C.text, cursor:"pointer", fontFamily:"inherit" }}>My Posts</button>}
                <button onClick={() => { logout(); setMenu(false); setPage("Home"); }} style={{ display:"block", width:"100%", textAlign:"left", padding:"10px 16px 12px", background:"none", border:"none", fontSize:13, color:"#EF4444", cursor:"pointer", fontFamily:"inherit" }}>Logout</button>
              </div>
            )}
          </div>
        ) : null}
        {user && (
          <button onClick={() => setPage("Submit")} style={{ background:C.orange, color:"#fff", border:"none", borderRadius:8, padding:"7px 14px", fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>+ Submit</button>
        )}
      </div>
    </nav>
  );
}
