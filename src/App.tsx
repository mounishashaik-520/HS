/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { C } from "./constants";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./components/pages/HomePage";
import { StartupsPage } from "./components/pages/StartupsPage";
import { CommunityPage } from "./components/pages/CommunityPage";
import { EventsPage } from "./components/pages/EventsPage";
import { JobsPage } from "./components/pages/JobsPage";
import { NewsPage } from "./components/pages/NewsPage";
import { SubmitPage } from "./components/pages/SubmitPage";
import { LoginPage, SignupPage } from "./components/pages/AuthPages";
import { DashboardPage } from "./components/pages/DashboardPage";
import { MyPostsPage } from "./components/pages/MyPostsPage";
import { isSupabaseConfigured } from "./lib/supabase";
import { ConfigError } from "./components/ConfigError";
import { SplashScreen } from "./components/SplashScreen";

function MainApp() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState("Home");
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 5000);
    return () => clearTimeout(t);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!isSupabaseConfigured) {
    return <ConfigError />;
  }

  if (loading) {
    return (
      <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:C.bg }}>
        <div style={{ textAlign:"center" }}>
          <div style={{ width:40, height:40, border:`4px solid ${C.orange}22`, borderTopColor:C.orange, borderRadius:"50%", animation:"spin 1s linear infinite", margin:"0 auto 16px" }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <div style={{ color:C.muted, fontSize:14, fontWeight:500 }}>Loading HydStartup...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (page === "Signup") return <SignupPage setPage={setPage} />;
    return <LoginPage setPage={setPage} />;
  }

  const pageMap: Record<string, React.ReactElement> = {
    Home:      <HomePage setPage={setPage} />,
    Startups:  <StartupsPage />,
    Community: <CommunityPage />,
    Events:    <EventsPage />,
    Jobs:      <JobsPage />,
    News:      <NewsPage />,
    Submit:    <SubmitPage setPage={setPage} />,
    Dashboard: <DashboardPage setPage={setPage} />,
    MyPosts:   <MyPostsPage setPage={setPage} />,
  };

  return (
    <div style={{ fontFamily:"'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif", background:C.bg, minHeight:"100vh" }}>
      <Navbar page={page} setPage={setPage} />
      {pageMap[page] || pageMap.Home}
      <footer style={{ background:C.navy, padding:"26px 32px", textAlign:"center" }}>
        <div style={{ color:"rgba(255,255,255,0.3)", fontSize:12 }}>
          2026 HydStartup · Hyderabad startup ecosystem
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <MainApp />
      </AppProvider>
    </AuthProvider>
  );
}
