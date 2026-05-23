"use client";

import React, { useState } from "react";
import { Search, Sparkles, Terminal, ArrowRight, Zap, TrendingUp, Code2 } from "lucide-react";
import { Github } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onSearch: (username: string) => void;
  isMockData: boolean;
}

export function EmptyState({ onSearch, isMockData }: EmptyStateProps) {
  const [inputVal, setInputVal] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal.trim());
    }
  };

  const demoUsers = [
    { username: "tiangolo", name: "FastAPI Author", color: "from-emerald-400 to-teal-500" },
    { username: "yyx990803", name: "Vite & Vue Creator", color: "from-green-400 to-emerald-500" },
    { username: "torvalds", name: "Linux & Git Founder", color: "from-blue-400 to-indigo-500" },
    { username: "gaearon", name: "React Alumni Co-author", color: "from-sky-400 to-blue-500" },
    { username: "lubanrahat", name: "SaaS Dev Starter", color: "from-indigo-400 to-cyan-500" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center justify-center select-none text-center relative overflow-hidden">
      
      {/* Background Floating Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] animate-float-slow -z-10" />
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-cyan-600/5 rounded-full blur-[80px] -z-10" />

      {/* Futuristic Header Badges */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-white/[0.06] text-xs font-bold text-slate-300 tracking-wider mb-6 animate-fade-in shadow-inner">
        <Sparkles className="size-3.5 text-indigo-400 animate-spin-slow" />
        <span>CYBERTELEMETRY SUITE v1.2</span>
      </div>

      {/* Hero Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.1] mb-6">
        GitHub Profile{" "}
        <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
          Intelligence
        </span>
      </h1>

      {/* Subtext */}
      <p className="text-base sm:text-lg md:text-[19px] text-slate-300 max-w-2xl leading-relaxed mb-10 font-medium">
        Search, map, and dissect developer activities, contribution heatmaps, programming tech stacks, and repos in a gorgeous startup dashboard.
      </p>

      {/* Main Search Bar */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl relative z-10 mb-14 group">
        {/* Glowing input border */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-600 to-cyan-500 opacity-20 group-focus-within:opacity-55 blur-md transition-all duration-300" />
        
        <div className="relative glass-panel rounded-2xl border-white/[0.08] shadow-2xl flex items-center p-2">
          <Search className="size-5.5 text-slate-400 ml-3.5 shrink-0" />
          
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter GitHub username (e.g. tiangolo)..."
            className="w-full bg-transparent border-0 outline-none text-[15px] sm:text-base font-semibold text-white placeholder-slate-400/70 px-3.5 h-12 focus:ring-0"
          />

          <Button 
            type="submit"
            className="h-11 px-5 sm:px-6 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-bold rounded-xl tracking-wide transition-all shadow-md active:translate-y-px cursor-pointer shrink-0"
          >
            Find Developer
            <ArrowRight className="size-4 shrink-0 ml-1.5" />
          </Button>
        </div>
      </form>

      {/* Quick Explore Grid */}
      <div className="w-full max-w-3xl flex flex-col items-center gap-4 relative z-10">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400/80 flex items-center gap-2">
          <Zap className="size-3.5 text-violet-400" /> Discover Popular Profiles
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 w-full mt-1">
          {demoUsers.map((user) => (
            <button
              key={user.username}
              onClick={() => onSearch(user.username)}
              className="glass-panel-interactive p-4 rounded-xl border-white/[0.04] text-center flex flex-col items-center gap-2.5 cursor-pointer group"
            >
              {/* Fake small icon/avatar with matching gradient */}
              <div className={`size-9 rounded-lg bg-gradient-to-tr ${user.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                <Github className="size-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">@{user.username}</p>
                <p className="text-[9px] text-slate-400/70 font-semibold mt-0.5">{user.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Highlighting Features Info badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl border-t border-white/[0.04] pt-14 mt-16 text-left">
        <div className="flex gap-4">
          <div className="size-10 rounded-xl bg-indigo-500/10 border border-indigo-400/10 flex items-center justify-center shrink-0 text-indigo-400">
            <Terminal className="size-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-1">Developer Telemetry</h4>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">View repositories, coding stats, languages used, and account data instantly.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="size-10 rounded-xl bg-cyan-500/10 border border-cyan-400/10 flex items-center justify-center shrink-0 text-cyan-400">
            <TrendingUp className="size-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-1">Activity Tracking</h4>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">Map commits, pull requests, issue opening, and branch logs on interactive timelines.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="size-10 rounded-xl bg-violet-500/10 border border-violet-400/10 flex items-center justify-center shrink-0 text-violet-400">
            <Code2 className="size-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-1">Stack Diagnostics</h4>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">Automatically scan and group primary programming languages to render tags.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
