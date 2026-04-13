
import React, { useState } from "react";
import { C, SC, STC } from "../constants";

export function SectorPill({ sector }: { sector: string }) {
  const s = SC[sector as keyof typeof SC] || { bg:"#F3F4F6", text:"#374151", border:"#D1D5DB", dot:"#9CA3AF" };
  return (
    <span style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}`, borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700, display:"inline-flex", alignItems:"center", gap:4, whiteSpace:"nowrap" }}>
      <span style={{ width:6, height:6, borderRadius:"50%", background:s.dot, flexShrink:0 }} />
      {sector}
    </span>
  );
}

export function StagePill({ stage }: { stage: string }) {
  const s = STC[stage as keyof typeof STC] || STC["Seed"];
  return <span style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}`, borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600, whiteSpace:"nowrap" }}>{stage}</span>;
}

export function AiBadge() {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:"linear-gradient(135deg,#667eea,#764ba2)", color:"#fff", borderRadius:20, padding:"2px 9px", fontSize:10, fontWeight:700 }}>
      ✦ AI Summary
    </span>
  );
}

export function TrendBadge() {
  return <span style={{ background:"#FEF3C7", color:"#D97706", border:"1px solid #FCD34D", borderRadius:20, padding:"2px 8px", fontSize:10, fontWeight:700 }}>Trending</span>;
}

export function Card({ children, style = {}, onClick, ...props }: any) {
  const [h, setH] = useState(false);
  return (
    <div
      {...props}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      onClick={onClick}
      style={{ background:C.card, border:`1px solid ${h ? C.orange : C.border}`, borderRadius:16, padding:20, transition:"all 0.22s cubic-bezier(.4,0,.2,1)", transform:h ? "translateY(-4px)" : "none", boxShadow:h ? "0 12px 32px rgba(255,107,53,0.12)" : "0 1px 4px rgba(0,0,0,0.05)", cursor:onClick ? "pointer" : "default", ...style }}
    >
      {children}
    </div>
  );
}

export function OBtn({ children, onClick, style = {}, disabled = false, variant = "fill" }: { children: React.ReactNode, onClick?: () => void, style?: React.CSSProperties, disabled?: boolean, variant?: "fill" | "ghost" }) {
  const [h, setH] = useState(false);
  const base = variant === "fill"
    ? { background:h ? C.orangeDark : C.orange, color:"#fff", border:"none" }
    : { background:"none", color:C.orange, border:`1.5px solid ${C.orange}` };
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...base, borderRadius:10, padding:"10px 22px", fontWeight:700, fontSize:13, cursor:disabled ? "not-allowed" : "pointer", transition:"all 0.18s", opacity:disabled ? 0.6 : 1, fontFamily:"inherit", ...style }}>
      {children}
    </button>
  );
}

export function FInput({ label, type = "text", value, onChange, placeholder, required }: any) {
  const [f, setF] = useState(false);
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.text, marginBottom:5 }}>
        {label}{required && <span style={{ color:C.orange }}> *</span>}
      </label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        onFocus={() => setF(true)} onBlur={() => setF(false)}
        style={{ width:"100%", border:`1.5px solid ${f ? C.orange : C.border}`, borderRadius:10, padding:"10px 13px", fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"inherit", background:"#fff", transition:"border-color 0.2s" }} />
    </div>
  );
}

export function FSelect({ label, value, onChange, options }: any) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.text, marginBottom:5 }}>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        style={{ width:"100%", border:`1.5px solid ${C.border}`, borderRadius:10, padding:"10px 13px", fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"inherit", background:"#fff" }}>
        {options.map((o: any) => <option key={o.v || o} value={o.v || o}>{o.l || o}</option>)}
      </select>
    </div>
  );
}

export function FTextarea({ label, value, onChange, placeholder }: any) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.text, marginBottom:5 }}>{label}</label>
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3}
        style={{ width:"100%", border:`1.5px solid ${C.border}`, borderRadius:10, padding:"10px 13px", fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"inherit", resize:"vertical", background:"#fff" }} />
    </div>
  );
}

export function SectionHead({ badge, title, action, onAction }: any) {
  return (
    <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:18 }}>
      <div>
        {badge && <div style={{ display:"inline-block", background:C.orangeLight, borderRadius:20, padding:"3px 12px", fontSize:11, color:C.orange, fontWeight:700, marginBottom:6 }}>{badge}</div>}
        <h2 style={{ fontSize:20, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.3 }}>{title}</h2>
      </div>
      {action && <button onClick={onAction} style={{ background:"none", border:`1px solid ${C.orange}`, color:C.orange, borderRadius:8, padding:"5px 14px", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>{action}</button>}
    </div>
  );
}
