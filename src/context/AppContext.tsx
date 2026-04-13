import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { STARTUPS_SEED, EVENTS_SEED, JOBS_SEED, COMMUNITIES_SEED, NEWS_SEED } from "../constants";
import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";
import { generateStartupSummary, fetchLatestNews } from "../services/geminiService";

const ls = {
  get: (k: string, fb: any) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
  set: (k: string, v: any) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

export const AppCtx = createContext<any>(null);
export const useApp = () => useContext(AppCtx);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [startups, setStartups] = useState<any[]>(STARTUPS_SEED);
  const [communities, setCommunities] = useState<any[]>(COMMUNITIES_SEED);
  const [events, setEvents] = useState<any[]>(EVENTS_SEED);
  const [jobs, setJobs] = useState<any[]>(JOBS_SEED);
  const [news, setNews] = useState<any[]>(() => ls.get("hyd_news_v1", NEWS_SEED));
  const [myPosts, setMyPosts] = useState<any[]>([]);
  const [viewed, setViewed] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load user-specific viewed history
  useEffect(() => {
    if (user) {
      setViewed(ls.get(`hyd_viewed_${user.id}`, []));
    } else {
      setViewed([]);
    }
  }, [user]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [sRes, jRes, eRes, cRes] = await Promise.all([
        supabase.from("startups").select("*").order("created_at", { ascending: false }),
        supabase.from("jobs").select("*").order("created_at", { ascending: false }),
        supabase.from("events").select("*").order("created_at", { ascending: false }),
        supabase.from("communities").select("*").order("created_at", { ascending: false }),
      ]);

      if (sRes.error) console.warn("Startups fetch error:", sRes.error.message);
      if (jRes.error) console.warn("Jobs fetch error:", jRes.error.message);
      if (eRes.error) console.warn("Events fetch error:", eRes.error.message);
      if (cRes.error) console.warn("Communities fetch error:", cRes.error.message);

      if (sRes.data && sRes.data.length > 0) {
        const mapped = sRes.data.map((s: any) => ({
          ...s,
          aiSummary: s.ai_summary || s.aiSummary
        }));
        setStartups(mapped);
      }
      if (jRes.data && jRes.data.length > 0) setJobs(jRes.data);
      if (eRes.data && eRes.data.length > 0) setEvents(eRes.data);
      if (cRes.data && cRes.data.length > 0) {
        const mapped = cRes.data.map((c: any) => ({
          ...c,
          eventsHosted: c.events_hosted || c.eventsHosted
        }));
        setCommunities(mapped);
      }

      if (user) {
        const [myS, myJ, myE] = await Promise.all([
          supabase.from("startups").select("*").eq("user_id", user.id),
          supabase.from("jobs").select("*").eq("user_id", user.id),
          supabase.from("events").select("*").eq("user_id", user.id),
        ]);
        
        const allMyPosts = [
          ...(myS.data || []).map(p => ({ ...p, postType: "startup" })),
          ...(myJ.data || []).map(p => ({ ...p, postType: "job" })),
          ...(myE.data || []).map(p => ({ ...p, postType: "event" })),
        ].sort((a, b) => (b.created_at || b.createdAt || 0) - (a.created_at || a.createdAt || 0));
        
        setMyPosts(allMyPosts);
      }
    } catch (err: any) {
      console.error("Error fetching data:", err);
      if (err.message === "Failed to fetch") {
        setError("Connection failed. Please check your .env file and Supabase URL.");
      } else {
        setError(err.message || "An error occurred while fetching data.");
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const trackView = useCallback((id: string) => {
    if (!user) return;
    setViewed((prev: any[]) => {
      const filtered = prev.filter(v => v.id !== id);
      const updated = [{ id, viewedAt: Date.now() }, ...filtered].slice(0, 30);
      ls.set(`hyd_viewed_${user.id}`, updated);
      return updated;
    });
  }, [user]);

  const addPost = useCallback(async (post: any) => {
    if (!user) return;
    try {
      const pType = post.postType;
      const table = pType === "startup" ? "startups" : pType === "job" ? "jobs" : "events";
      
      const { error } = await supabase.from(table).insert([{
        ...post,
        user_id: user.id
      }]);
      
      if (error) throw error;
      fetchData(); 
    } catch (err) {
      console.error("Error adding post:", err);
    }
  }, [user, fetchData]);

  const generateSummary = useCallback(async (startup: any) => {
    try {
      const summary = await generateStartupSummary(startup);
      
      if (summary) {
        setStartups(prev => {
          const updated = prev.map(s => String(s.id) === String(startup.id) ? { ...s, aiSummary: summary, ai_summary: summary } : s);
          return updated;
        });
        
        const { error } = await supabase
          .from("startups")
          .update({ ai_summary: summary })
          .eq("id", startup.id);
          
        if (error) console.warn("DB update error:", error.message);
      }
      return summary;
    } catch (err) {
      console.error("Error in generateSummary:", err);
      return null;
    }
  }, []);

  const refreshNews = useCallback(async () => {
    const latest = await fetchLatestNews();
    if (latest && latest.length > 0) {
      setNews(latest);
      ls.set("hyd_news_v1", latest);
    }
  }, []);

  return (
    <AppCtx.Provider value={{ 
      startups, communities, events, jobs, news, myPosts, viewed, 
      trackView, addPost, generateSummary, refreshNews,
      loading, error, refresh: fetchData 
    }}>
      {children}
    </AppCtx.Provider>
  );
}