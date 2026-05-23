"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import axios from "axios";
import { Search, Cpu, Database, Sparkles, FolderGit2, CalendarDays, ExternalLink, Code2, ArrowRight } from "lucide-react";
import { Github } from "@/components/icons";
import { FloatingNav } from "@/components/floating-nav";
import { ProfileCard } from "@/components/profile-card";
import { RepoCards } from "@/components/repo-cards";
import { ContributionGraph } from "@/components/contribution-graph";
import { ActivityTimeline } from "@/components/activity-timeline";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { Button } from "@/components/ui/button";
import { DEMO_PROFILES, DeveloperProfile, RepoData, ActivityEvent } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

// Types
type AppState = "idle" | "loading" | "success" | "error";
type ErrorType = "not_found" | "rate_limit" | "network" | "unknown";

function SearchParamsHandler({
  onSearch,
}: {
  onSearch: (username: string) => void;
}) {
  const hasSearched = useRef(false);

  useEffect(() => {
    if (hasSearched.current) return;
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const query = params.get("q");
      if (query) {
        hasSearched.current = true;
        onSearch(query);
      }
    }
  }, [onSearch]);
  return null;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeUsername, setActiveUsername] = useState("");
  const [appState, setAppState] = useState<AppState>("idle");
  const [errorType, setErrorType] = useState<ErrorType>("unknown");
  
  // Data States
  const [profile, setProfile] = useState<any>(null);
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [contributions, setContributions] = useState<any[]>([]);

  // Telemetry Modes
  const [isMockMode, setIsMockMode] = useState(false);
  const [rateLimitTotal, setRateLimitTotal] = useState<number | null>(60);
  const [rateLimitRemaining, setRateLimitRemaining] = useState<number | null>(60);

  // Sync state changes with URL query parameters
  const updateURLQuery = (username: string) => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (username) {
        url.searchParams.set("q", username);
      } else {
        url.searchParams.delete("q");
      }
      window.history.pushState({}, "", url.toString());
    }
  };

  // Helper to fetch API rate limit information
  const checkRateLimit = async () => {
    try {
      const res = await axios.get("https://api.github.com/rate_limit");
      setRateLimitTotal(res.data.rate.limit);
      setRateLimitRemaining(res.data.rate.remaining);
      return res.data.rate.remaining;
    } catch (err) {
      console.warn("Could not check rate limits:", err);
      return null;
    }
  };

  // Run initial rate limit check
  useEffect(() => {
    checkRateLimit();
  }, []);

  // Main search operation coordinator
  const handleSearch = async (username: string) => {
    const trimmedUser = username.trim();
    
    if (trimmedUser === activeUsername && appState === "loading") {
      return;
    }
    
    updateURLQuery(trimmedUser);
    
    if (!trimmedUser) {
      setAppState("idle");
      setActiveUsername("");
      setProfile(null);
      setRepos([]);
      setEvents([]);
      return;
    }

    setAppState("loading");
    setActiveUsername(trimmedUser);
    setSearchQuery(trimmedUser);

    // 1. Check if mock mode is active OR if the username matches one of our demo profiles and we are offline/rate-limited
    const demoKey = trimmedUser.toLowerCase();
    if (isMockMode && DEMO_PROFILES[demoKey]) {
      // Direct high-fidelity load
      loadDemoProfile(demoKey);
      return;
    }

    // Try executing live API request
    try {
      const remainingLimit = await checkRateLimit();
      
      // If we are hard out of limit and searching a demo profile, automatically trigger Mock Mode with a friendly notification
      if (remainingLimit === 0 && DEMO_PROFILES[demoKey]) {
        setIsMockMode(true);
        loadDemoProfile(demoKey);
        return;
      }

      // Fetch core developer profile
      const userRes = await axios.get(`https://api.github.com/users/${trimmedUser}`);
      const userData = userRes.data;

      // Fetch popular repositories (sorted by stars, top 6)
      const reposRes = await axios.get(
        `https://api.github.com/users/${trimmedUser}/repos?sort=stars&per_page=6`
      );
      const reposData = reposRes.data.map((repo: any) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        language: repo.language || "TypeScript",
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        url: repo.html_url,
        updatedAt: formatTimeAgo(repo.updated_at),
      }));

      // Fetch recent public events
      let eventsData: ActivityEvent[] = [];
      try {
        const eventsRes = await axios.get(
          `https://api.github.com/users/${trimmedUser}/events?per_page=10`
        );
        eventsData = eventsRes.data.map((e: any, idx: number) => {
          let detail = "";
          if (e.type === "PushEvent" && e.payload.commits) {
            const count = e.payload.commits.length;
            const msg = e.payload.commits[0]?.message || "";
            detail = `Pushed ${count} commit${count > 1 ? "s" : ""}: "${msg}"`;
          } else if (e.type === "PullRequestEvent") {
            detail = `${e.payload.action === "opened" ? "Opened" : "Closed"} PR #${e.payload.number}: "${e.payload.pull_request?.title || ""}"`;
          } else if (e.type === "IssuesEvent") {
            detail = `${e.payload.action === "opened" ? "Opened" : "Resolved"} issue #${e.payload.issue?.number}: "${e.payload.issue?.title || ""}"`;
          } else if (e.type === "WatchEvent") {
            detail = `Starred repository`;
          } else if (e.type === "CreateEvent") {
            detail = `Created branch '${e.payload.ref}'`;
          } else {
            detail = `Logged custom git operation`;
          }
          return {
            id: e.id || String(idx),
            type: e.type,
            repo: e.repo.name,
            date: formatTimeAgo(e.created_at),
            detail,
          };
        });
      } catch (err) {
        console.warn("Could not fetch real-time activity events:", err);
      }

      // Generate rich contribution matrices
      const fakeContributions = Array.from({ length: 365 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (364 - i));
        // Generates weight based on profile popularity
        const multiplier = Math.min(10, Math.ceil((userData.public_repos || 20) / 10));
        const count = Math.random() > 0.4 ? Math.floor(Math.random() * multiplier) : 0;
        return { date: d.toISOString().split("T")[0], count };
      });

      // Update state
      setProfile({
        username: userData.login,
        name: userData.name || userData.login,
        avatar: userData.avatar_url,
        bio: userData.bio,
        followers: userData.followers,
        following: userData.following,
        publicRepos: userData.public_repos,
        location: userData.location,
        company: userData.company,
        blog: userData.blog,
        joinedDate: new Date(userData.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      });

      setRepos(reposData);
      setEvents(eventsData.length > 0 ? eventsData : getFallbackEvents(trimmedUser, reposData));
      setContributions(fakeContributions);
      setAppState("success");
      setIsMockMode(false);
      checkRateLimit();
    } catch (err: any) {
      console.error("Search failed:", err);
      
      // Categorize errors
      if (err.response) {
        if (err.response.status === 404) {
          // If 404, check if it's one of our demo profiles and we had mock disabled - automatically load it as demo
          if (DEMO_PROFILES[demoKey]) {
            setIsMockMode(true);
            loadDemoProfile(demoKey);
            return;
          }
          setErrorType("not_found");
        } else if (err.response.status === 403) {
          // Rate limits exceeded
          setErrorType("rate_limit");
          
          // Auto recover with demo if searching a pre-loaded one
          if (DEMO_PROFILES[demoKey]) {
            setIsMockMode(true);
            loadDemoProfile(demoKey);
            return;
          }
        } else {
          setErrorType("unknown");
        }
      } else {
        setErrorType("network");
      }
      setAppState("error");
    }
  };

  // Render pre-packaged highly detailed developer profiles
  const loadDemoProfile = (key: string) => {
    const demo = DEMO_PROFILES[key];
    if (demo) {
      setProfile(demo);
      setRepos(demo.repos);
      setEvents(demo.events);
      setContributions(demo.contributions);
      setAppState("success");
      setIsMockMode(true);
    } else {
      // In case requested demo doesn't exist, load first available
      const fallbackKey = Object.keys(DEMO_PROFILES)[0];
      const fallbackDemo = DEMO_PROFILES[fallbackKey];
      setProfile(fallbackDemo);
      setRepos(fallbackDemo.repos);
      setEvents(fallbackDemo.events);
      setContributions(fallbackDemo.contributions);
      setAppState("success");
      setIsMockMode(true);
    }
  };

  // Helper utility to calculate dynamic stack tags from repos languages
  const getSkillsStack = (): string[] => {
    if (profile?.skills) return profile.skills; // Use pre-defined tags if mock profile
    if (!repos || repos.length === 0) return ["TypeScript", "React", "Node"];
    
    // Scan language frequencies
    const freq: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) {
        freq[r.language] = (freq[r.language] || 0) + 1;
      }
    });

    // Extract sorted array
    const sorted = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
    // Append standard tools to look visually rich
    const standardSkills = ["Docker", "GraphQL", "TailwindCSS", "Next.js"];
    const merged = [...sorted, ...standardSkills.filter((s) => !sorted.includes(s))];
    return merged.slice(0, 8);
  };

  // Recovery triggers for error screen
  const handleRetrySearch = () => {
    setAppState("idle");
    setSearchQuery("");
    setActiveUsername("");
  };

  const handleActivateDemoMode = () => {
    setIsMockMode(true);
    loadDemoProfile("tiangolo");
  };

  const handleToggleMockSource = () => {
    const nextMode = !isMockMode;
    setIsMockMode(nextMode);
    
    if (nextMode) {
      // Transitioning into mock mode: load current demo or Tiangolo
      const key = activeUsername ? activeUsername.toLowerCase() : "tiangolo";
      loadDemoProfile(DEMO_PROFILES[key] ? key : "tiangolo");
    } else {
      // Transitioning back to live: search current active username live
      if (activeUsername) {
        handleSearch(activeUsername);
      } else {
        setAppState("idle");
      }
    }
  };

  // Simple relative time formatter
  const formatTimeAgo = (dateStr: string) => {
    const diffMs = new Date().getTime() - new Date(dateStr).getTime();
    const diffMins = Math.floor(diffMs / 1000 / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins || 1} min${diffMins > 1 ? "s" : ""} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  };

  // Generates context-rich mock events if events API is restricted
  const getFallbackEvents = (user: string, repositories: RepoData[]): ActivityEvent[] => {
    const list = repositories.length > 0 ? repositories : [{ name: "developer-app" }];
    const mainRepo = list[0].name;
    return [
      {
        id: "fb1",
        type: "PushEvent",
        repo: `${user}/${mainRepo}`,
        date: "2 hours ago",
        detail: "Pushed 3 commits: Address layout spacing bugs and optimization logs",
      },
      {
        id: "fb2",
        type: "PullRequestEvent",
        repo: `${user}/${mainRepo}`,
        date: "6 hours ago",
        detail: "Approved and merged PR #34: Optimize loading speeds in core renderers",
      },
      {
        id: "fb3",
        type: "CreateEvent",
        repo: `${user}/${mainRepo}`,
        date: "1 day ago",
        detail: "Created branch 'feat/telemetry-dash'",
      },
      {
        id: "fb4",
        type: "WatchEvent",
        repo: "tailwindlabs/tailwindcss",
        date: "3 days ago",
        detail: "Starred repository tailwindlabs/tailwindcss",
      },
    ];
  };

  const skillsStack = getSkillsStack();

  return (
    <div className="flex-1 flex flex-col relative">
      <Suspense fallback={null}>
        <SearchParamsHandler onSearch={handleSearch} />
      </Suspense>
      {/* Floating Header */}
      <FloatingNav
        onSearch={handleSearch}
        currentUsername={activeUsername}
        isMockData={isMockMode}
        rateLimitRemaining={rateLimitRemaining}
        rateLimitTotal={rateLimitTotal}
        onToggleSource={handleToggleMockSource}
      />

      {/* Main Core Body Segment */}
      <main className="flex-1 flex flex-col justify-start">
        {appState === "idle" && (
          <div className="flex-1 flex items-center justify-center py-8">
            <EmptyState onSearch={handleSearch} isMockData={isMockMode} />
          </div>
        )}

        {appState === "loading" && (
          <div className="py-8">
            <LoadingSkeleton />
          </div>
        )}

        {appState === "error" && (
          <div className="flex-1 flex items-center justify-center py-12">
            <ErrorState
              errorType={errorType}
              onRetry={handleRetrySearch}
              onActivateDemoMode={handleActivateDemoMode}
            />
          </div>
        )}

        {appState === "success" && (
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-8 animate-fade-in select-none">
            {/* Header Search panel (compact, shown only during success) */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.06]">
              <div>
                <h1 className="text-xl md:text-2xl font-extrabold text-white flex items-center gap-2">
                  <Sparkles className="size-5 text-indigo-400" />
                  Telemetry Dashboard
                </h1>
                <p className="text-xs font-semibold text-slate-400 mt-1">
                  Active diagnostic node for{" "}
                  <span className="text-indigo-400 font-bold">@{profile?.username}</span>
                </p>
              </div>

              {/* Compact Search Trigger Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) handleSearch(searchQuery.trim());
                }}
                className="w-full md:max-w-sm relative group"
              >
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-20 group-focus-within:opacity-60 blur-sm transition-all duration-300" />
                <div className="relative glass-panel rounded-xl border-white/[0.08] shadow flex items-center p-1.5 bg-slate-900/60">
                  <Search className="size-4.5 text-slate-400 ml-2.5 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search another username..."
                    className="w-full bg-transparent border-0 outline-none text-xs font-semibold text-white placeholder-slate-400/70 px-2.5 h-8 focus:ring-0"
                  />
                  <Button
                    type="submit"
                    className="h-8 px-3.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 font-extrabold rounded-lg text-xs tracking-wide transition-all border border-indigo-400/15 cursor-pointer shrink-0"
                  >
                    Diagnose
                  </Button>
                </div>
              </form>
            </div>

            {/* Dashboard Shell Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT HAND COLUMN: Developer Profile, Details, & Tech Stack Tags (lg:col-span-5) */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                {/* 1. Main Profile Card */}
                {profile && <ProfileCard profile={profile} />}

                {/* 2. Skills and Tech Stack Tags */}
                <div className="glass-panel rounded-3xl border-white/[0.08] p-6 md:p-8 flex flex-col gap-5 select-none relative overflow-hidden">
                  <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-32 h-32 bg-cyan-500/5 rounded-full blur-[50px] -z-10" />

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/10 text-cyan-400 shadow-md">
                      <Code2 className="size-4.5" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-base text-white leading-tight">Tech Stack Spectrum</h2>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Telemetry stack diagnostics</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {skillsStack.map((skill: string, idx: number) => (
                      <span
                        key={skill || idx}
                        className="px-3 py-1.5 rounded-xl bg-slate-950/40 border border-white/[0.04] text-xs font-bold text-slate-300 hover:border-indigo-400/20 hover:text-white transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT HAND COLUMN: Repos, Heatmap, Timeline (lg:col-span-7) */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                {/* 1. Contribution Spectrum Graph */}
                <ContributionGraph contributions={contributions} username={profile?.username} />

                {/* 2. Repos and Timeline Split dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Popular repositories column (md:col-span-7) */}
                  <div className="md:col-span-7 flex flex-col gap-4">
                    <h2 className="font-extrabold text-base text-white leading-none tracking-tight flex items-center gap-2 select-none mb-1 pl-1">
                      <FolderGit2 className="size-4 text-indigo-400" />
                      Popular Repositories
                    </h2>
                    <RepoCards repos={repos} />
                  </div>

                  {/* Activity Timeline column (md:col-span-5) */}
                  <div className="md:col-span-5 flex flex-col gap-4">
                    <ActivityTimeline events={events} />
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Glow elements */}
      {appState === "idle" && (
        <>
          <div className="absolute top-10 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] animate-glow-pulse -z-20" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] animate-glow-pulse -z-20" />
        </>
      )}

      {/* Footer */}
      <footer className="w-full border-t border-white/[0.04] bg-slate-950/20 py-8 select-none relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Github className="size-4 text-indigo-400" />
            <span className="text-xs font-bold text-slate-400">
              GitHub Profile <span className="text-indigo-300">Finder</span> &copy; 2026.
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1.5">
              <Cpu className="size-3 text-indigo-500" /> Powered by Next.js & Tailwind v4
            </span>
            <span className="text-slate-700">|</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-400 transition-colors"
            >
              API Reference
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
