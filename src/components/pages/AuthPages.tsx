
import { useState, useEffect } from "react";
import { C } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import { FInput, OBtn } from "../SharedUI";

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

export function LoginPage({ setPage }: any) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const anim = useFadeIn([]);

  async function go() {
    if (!email || !pw) { setErr("Please fill all fields."); return; }
    setLoading(true);
    setErr("");
    try {
      await login(email, pw);
      setPage("Home");
    } catch (e: any) {
      setErr(e.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight:"calc(100vh - 58px)", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"100%", maxWidth:420, ...anim }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:64, height:64, background:C.orange, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:28, color:"#fff", margin:"0 auto 16px", boxShadow:"0 10px 25px rgba(255,107,53,0.2)" }}>HS</div>
          <h1 style={{ fontSize:26, fontWeight:900, color:C.text, margin:"0 0 8px", letterSpacing:-0.5 }}>Welcome back</h1>
          <p style={{ color:C.muted, fontSize:14, margin:0 }}>Sign in to your HydStartup account</p>
        </div>
        <div style={{ background:"#fff", borderRadius:20, padding:28, boxShadow:"0 4px 24px rgba(0,0,0,0.07)", border:`1px solid ${C.border}` }}>
          {err && <div style={{ background:"#FEF2F2", border:"1px solid #FCA5A5", borderRadius:8, padding:"10px 14px", fontSize:13, color:"#DC2626", marginBottom:16 }}>{err}</div>}
          <FInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
          <FInput label="Password" type="password" value={pw} onChange={setPw} placeholder="Your password" required />
          <OBtn onClick={go} disabled={loading} style={{ width:"100%", padding:12, marginTop:4, fontSize:14 }}>
            {loading ? "Signing in..." : "Sign in"}
          </OBtn>
        </div>
        <p style={{ textAlign:"center", marginTop:20, fontSize:13, color:C.muted }}>
          No account?{" "}
          <button onClick={() => setPage("Signup")} style={{ background:"none", border:"none", color:C.orange, fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"inherit" }}>Sign up free</button>
        </p>
      </div>
    </div>
  );
}

export function SignupPage({ setPage }: any) {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [role, setRole] = useState("explorer");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const anim = useFadeIn([]);

  async function go() {
    if (!name || !email || !pw) { setErr("Please fill all fields."); return; }
    if (pw.length < 6) { setErr("Password must be at least 6 characters."); return; }
    setLoading(true);
    setErr("");
    setMsg("");
    try {
      await signup(email, pw, name, role);
      setMsg("Signup successful! You can now sign in.");
      setTimeout(() => setPage("Login"), 2000);
    } catch (e: any) {
      setErr(e.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight:"calc(100vh - 58px)", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"100%", maxWidth:420, ...anim }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:64, height:64, background:C.orange, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:28, color:"#fff", margin:"0 auto 16px", boxShadow:"0 10px 25px rgba(255,107,53,0.2)" }}>HS</div>
          <h1 style={{ fontSize:26, fontWeight:900, color:C.text, margin:"0 0 8px", letterSpacing:-0.5 }}>Join HydStartup</h1>
          <p style={{ color:C.muted, fontSize:14, margin:0 }}>Hyderabad's startup ecosystem in one place</p>
        </div>
        <div style={{ background:"#fff", borderRadius:20, padding:28, boxShadow:"0 4px 24px rgba(0,0,0,0.07)", border:`1px solid ${C.border}` }}>
          {err && <div style={{ background:"#FEF2F2", border:"1px solid #FCA5A5", borderRadius:8, padding:"10px 14px", fontSize:13, color:"#DC2626", marginBottom:16 }}>{err}</div>}
          {msg && <div style={{ background:"#F0FDF4", border:"1px solid #86EFAC", borderRadius:8, padding:"10px 14px", fontSize:13, color:"#166534", marginBottom:16 }}>{msg}</div>}
          <FInput label="Full name" value={name} onChange={setName} placeholder="Arjun Sharma" required />
          <FInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
          <FInput label="Password" type="password" value={pw} onChange={setPw} placeholder="Min 6 characters" required />
          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.text, marginBottom:8 }}>I want to <span style={{ color:C.orange }}>*</span></label>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {[{v:"explorer",l:"Explore",d:"Browse startups, jobs & events"},{v:"contributor",l:"Contribute",d:"Submit startups, jobs & events"}].map(({v,l,d}) => (
                <div key={v} onClick={() => setRole(v)} style={{ border:`2px solid ${role===v?C.orange:C.border}`, borderRadius:12, padding:"12px 14px", cursor:"pointer", background:role===v?C.orangeLight:"#fff", transition:"all 0.15s" }}>
                  <div style={{ fontWeight:700, fontSize:13, color:role===v?C.orange:C.text, marginBottom:3 }}>{l}</div>
                  <div style={{ fontSize:11, color:C.muted }}>{d}</div>
                </div>
              ))}
            </div>
          </div>
          <OBtn onClick={go} style={{ width:"100%", padding:12, fontSize:14 }}>Create account</OBtn>
        </div>
        <p style={{ textAlign:"center", marginTop:20, fontSize:13, color:C.muted }}>
          Already have an account?{" "}
          <button onClick={() => setPage("Login")} style={{ background:"none", border:"none", color:C.orange, fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"inherit" }}>Sign in</button>
        </p>
      </div>
    </div>
  );
}
