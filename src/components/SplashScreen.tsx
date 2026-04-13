
import React, { useState, useEffect } from "react";
import { C } from "../constants";

export function SplashScreen() {
  const [show, setShow] = useState(true);
  const [pulse, setPulse] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setPulse(p => p === 1 ? 1.1 : 1);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ 
      position: "fixed", 
      inset: 0, 
      background: C.navy, 
      display: "flex", 
      flexDirection: "column",
      alignItems: "center", 
      justifyContent: "center", 
      zIndex: 9999,
      transition: "opacity 0.8s ease-out"
    }}>
      <style>{`
        @keyframes HS-float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes HS-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255,107,53,0.2); }
          50% { box-shadow: 0 0 60px rgba(255,107,53,0.6); }
        }
      `}</style>
      
      <div style={{ 
        width: 120, 
        height: 120, 
        background: C.orange, 
        borderRadius: 28, 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        color: "#fff", 
        fontSize: 48, 
        fontWeight: 900,
        marginBottom: 24,
        animation: "HS-float 3s ease-in-out infinite, HS-glow 3s ease-in-out infinite",
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}>
        HS
      </div>
      
      <div style={{ 
        color: "#fff", 
        fontSize: 24, 
        fontWeight: 800, 
        letterSpacing: "-0.5px",
        opacity: 0.9
      }}>
        HydStartup
      </div>
      
      <div style={{ 
        marginTop: 16,
        width: 200,
        height: 4,
        background: "rgba(255,255,255,0.1)",
        borderRadius: 2,
        overflow: "hidden",
        position: "relative"
      }}>
        <div style={{ 
          position: "absolute",
          left: 0,
          top: 0,
          height: "100%",
          width: "100%",
          background: C.orange,
          animation: "HS-loading 5s linear forwards"
        }} />
      </div>
      
      <style>{`
        @keyframes HS-loading {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
      
      <div style={{ 
        position: "absolute",
        bottom: 40,
        color: "rgba(255,255,255,0.3)",
        fontSize: 12,
        fontWeight: 500
      }}>
        Hyderabad Startup Ecosystem
      </div>
    </div>
  );
}
