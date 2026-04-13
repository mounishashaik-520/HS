
import { useEffect, useState } from "react";
import { C } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { OBtn } from "../SharedUI";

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

export function MyPostsPage({ setPage }: any) {
  const { user } = useAuth();
  const { myPosts } = useApp();
  const anim = useFadeIn([]);

  if (!user || user.role !== "contributor") return (
    <div style={{ minHeight:"calc(100vh - 58px)", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg, padding:40 }}>
      <div style={{ textAlign:"center" }}>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, marginBottom:8 }}>Contributors only</h2>
        <OBtn onClick={() => setPage("Signup")}>Create contributor account</OBtn>
      </div>
    </div>
  );

  const posts = myPosts;
  const typeIcon: any = { startup:"🚀", job:"💼", event:"📅" };
  const typeColor: any = { startup:C.orange, job:C.cyan, event:C.purple };

  return (
    <div style={{ background:C.bg, minHeight:"calc(100vh - 58px)", padding:32, ...anim }}>
      <div style={{ maxWidth:860, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28 }}>
          <div>
            <div style={{ display:"inline-block", background:C.orangeLight, borderRadius:20, padding:"3px 12px", fontSize:11, color:C.orange, fontWeight:700, marginBottom:6 }}>Contributor</div>
            <h1 style={{ fontSize:26, fontWeight:900, color:C.text, margin:0 }}>My Posts</h1>
          </div>
          <OBtn onClick={() => setPage("Submit")}>+ Submit new</OBtn>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
          {["startup","job","event"].map(t => (
            <div key={t} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:14, padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ fontSize:24 }}>{typeIcon[t]}</span>
              <div>
                <div style={{ fontSize:24, fontWeight:900, color:typeColor[t] }}>{posts.filter((p: any) => (p.type || p.postType) === t).length}</div>
                <div style={{ fontSize:12, color:C.muted, textTransform:"capitalize" }}>{t}s submitted</div>
              </div>
            </div>
          ))}
        </div>

        {posts.length === 0 ? (
          <div style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:20, padding:60, textAlign:"center" }}>
            <div style={{ fontSize:48, marginBottom:16 }}>📝</div>
            <h3 style={{ fontSize:18, fontWeight:700, color:C.text, marginBottom:8 }}>No posts yet</h3>
            <p style={{ color:C.muted, marginBottom:20 }}>Submit your first startup, job, or event to the ecosystem.</p>
            <OBtn onClick={() => setPage("Submit")}>Submit something</OBtn>
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {posts.map((p: any) => {
              const pType = p.type || p.postType;
              return (
                <div key={p.id} style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:14, padding:"18px 22px", display:"flex", alignItems:"flex-start", gap:16 }}>
                  <div style={{ width:44, height:44, borderRadius:11, background:typeColor[pType] || C.orange, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{typeIcon[pType]}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:5 }}>
                      <span style={{ fontWeight:700, fontSize:15, color:C.text }}>{p.name || p.title}</span>
                      <span style={{ background:"#F0FDF4", color:"#166534", border:"1px solid #86EFAC", borderRadius:20, padding:"1px 8px", fontSize:10, fontWeight:700 }}>Live</span>
                      <span style={{ background:"#F3F4F6", color:C.muted, borderRadius:20, padding:"1px 8px", fontSize:10, textTransform:"capitalize" }}>{pType}</span>
                    </div>
                    <div style={{ fontSize:12, color:C.muted }}>
                      {p.pitch || p.venue || p.company || ""} · Submitted {new Date(p.created_at || p.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
