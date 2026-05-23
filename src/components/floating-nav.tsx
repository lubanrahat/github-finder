"use client";

import React from "react";
import { Search, Cpu, Database, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";
import { Github } from "@/components/icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface FloatingNavProps {
  onSearch: (username: string) => void;
  currentUsername: string;
  isMockData: boolean;
  rateLimitRemaining: number | null;
  rateLimitTotal: number | null;
  onToggleSource: () => void;
}

export function FloatingNav({
  onSearch,
  currentUsername,
  isMockData,
  rateLimitRemaining,
  rateLimitTotal,
  onToggleSource,
}: FloatingNavProps) {
  const quickSelectUsers = ["tiangolo", "yyx990803", "torvalds", "gaearon", "lubanrahat"];

  return (
    <nav className="sticky top-4 z-50 w-full max-w-7xl mx-auto px-4 md:px-8">
      <div className="glass-panel flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-3 rounded-2xl border-white/[0.08] backdrop-blur-xl shadow-xl">
        {/* Logo and Branding */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => onSearch("")}
        >
          <div className="relative flex items-center justify-center size-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-md group-hover:shadow-indigo-500/25 transition-all duration-300">
            <Github className="size-5 text-white transition-transform duration-500 group-hover:rotate-[360deg]" />
            <span className="absolute -top-1 -right-1 flex size-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full size-2.5 bg-cyan-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-bold text-lg tracking-tight text-white">
              GitHub<span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Finder</span>
            </div>
            <p className="text-[10px] text-slate-400/80 font-medium tracking-wide">DEVELOPER INTELLIGENCE</p>
          </div>
        </div>

        {/* Quick Select Badges */}
        <div className="hidden lg:flex items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-400/70 mr-1 flex items-center gap-1">
            <Sparkles className="size-3 text-violet-400" /> QUICK DEMOS:
          </span>
          {quickSelectUsers.map((user) => (
            <button
              key={user}
              onClick={() => onSearch(user)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide transition-all border",
                currentUsername.toLowerCase() === user.toLowerCase()
                  ? "bg-indigo-500/15 border-indigo-400/40 text-indigo-300 shadow-inner"
                  : "bg-slate-900/40 border-white/[0.05] text-slate-400 hover:border-slate-700 hover:text-white"
              )}
            >
              @{user}
            </button>
          ))}
        </div>

        {/* Data Source Badge and API Limits */}
        <div className="flex items-center gap-3">
          {/* Mock/Live Status Switch */}
          <button
            onClick={onToggleSource}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wider transition-all select-none cursor-pointer",
              isMockData
                ? "bg-amber-500/10 border-amber-500/35 text-amber-300 hover:bg-amber-500/20"
                : "bg-emerald-500/10 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/20"
            )}
            title={isMockData ? "Switch to Live GitHub API" : "Switch to Offline High-Fidelity Demo Data"}
          >
            {isMockData ? (
              <>
                <Database className="size-3.5 animate-pulse text-amber-400" />
                <span>DEMO ENVIRONMENT</span>
              </>
            ) : (
              <>
                <Cpu className="size-3.5 text-emerald-400" />
                <span>LIVE GITHUB API</span>
              </>
            )}
          </button>

          {/* API Rate Limit Counter */}
          {!isMockData && rateLimitRemaining !== null && rateLimitTotal !== null && (
            <div 
              className={cn(
                "hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold select-none",
                rateLimitRemaining < 10 
                  ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
                  : rateLimitRemaining < 30
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                  : "bg-slate-900/60 border-white/[0.05] text-slate-400"
              )}
              title="API limits remaining for your current IP address (Refreshes hourly)"
            >
              {rateLimitRemaining < 5 ? (
                <ShieldAlert className="size-3.5 text-rose-400" />
              ) : (
                <CheckCircle2 className="size-3.5 text-emerald-400" />
              )}
              <span>API: {rateLimitRemaining}/{rateLimitTotal}</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
