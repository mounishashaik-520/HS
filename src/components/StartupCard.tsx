
import { C, SC } from "../constants";
import { SectorPill, StagePill, AiBadge, TrendBadge, Card } from "./SharedUI";

export function StartupCard({ s, onSelect, compact = false }: any) {
  const sc = SC[s.sector as keyof typeof SC] || { dot:"#9CA3AF" };
  return (
    <Card onClick={() => onSelect(s)} style={compact ? { padding:14 } : {}}>
      <div style={{ height:3, background:sc.dot, borderRadius:"4px 4px 0 0", margin:compact ? "-14px -14px 12px" : "-20px -20px 14px" }} />
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:compact ? 8 : 10 }}>
        <div style={{ width:compact?34:40, height:compact?34:40, borderRadius:9, background:s.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:compact?14:16, flexShrink:0 }}>{s.name[0]}</div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontWeight:700, fontSize:compact?12:14, color:C.text, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.name}</div>
          <div style={{ fontSize:10, color:C.muted }}>{s.location}</div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:3, alignItems:"flex-end" }}>
          {s.isHiring && <span style={{ background:"#F0FDF4", color:"#166534", border:"1px solid #86EFAC", borderRadius:20, padding:"1px 7px", fontSize:10, fontWeight:700 }}>Hiring</span>}
          {s.trending && !compact && <TrendBadge />}
        </div>
      </div>
      {!compact && <p style={{ fontSize:12, color:C.muted, lineHeight:1.55, marginBottom:12, minHeight:34 }}>{s.pitch}</p>}
      <div style={{ display:"flex", gap:5, flexWrap:"wrap", alignItems:"center" }}>
        <SectorPill sector={s.sector} />
        {!compact && <StagePill stage={s.stage} />}
        {s.aiSummary && !compact && <AiBadge />}
        {!compact && <span style={{ marginLeft:"auto", fontSize:11, color:C.orange, fontWeight:600 }}>Details →</span>}
      </div>
    </Card>
  );
}
