"use client";

import React from "react";
import { AlertCircle, HelpCircle, RefreshCw, Database, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  errorType: "not_found" | "rate_limit" | "network" | "unknown";
  onRetry: () => void;
  onActivateDemoMode: () => void;
}

export function ErrorState({ errorType, onRetry, onActivateDemoMode }: ErrorStateProps) {
  
  const getErrorDetails = () => {
    switch (errorType) {
      case "not_found":
        return {
          title: "User Profile Not Found",
          desc: "The username you requested does not exist on GitHub. Double check the spelling or search for another profile.",
          icon: <HelpCircle className="size-8 text-rose-400" />,
        };
      case "rate_limit":
        return {
          title: "GitHub API Rate Limit Reached",
          desc: "Unauthenticated requests to the GitHub API are limited to 60 queries per hour per IP. Don't worry, you can switch to our high-fidelity offline environment immediately!",
          icon: <AlertCircle className="size-8 text-amber-400 animate-bounce" />,
        };
      case "network":
        return {
          title: "Network Connection Timeout",
          desc: "Failed to establish a handshake connection with GitHub servers. Inspect your local internet connectivity and try again.",
          icon: <AlertCircle className="size-8 text-rose-400" />,
        };
      default:
        return {
          title: "An Unknown Error Occurred",
          desc: "We encountered an unexpected telemetry issue while downloading details from GitHub. Please try another search.",
          icon: <AlertCircle className="size-8 text-slate-400" />,
        };
    }
  };

  const details = getErrorDetails();

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-16 flex flex-col items-center justify-center select-none text-center relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-500/5 rounded-full blur-[70px] -z-10" />

      {/* Main Glass Error Panel */}
      <div className="glass-panel w-full p-8 md:p-10 rounded-3xl border-white/[0.08] shadow-2xl relative z-10 flex flex-col items-center gap-6">
        
        {/* Animated Error Icon Badge */}
        <div className="size-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center shadow-md">
          {details.icon}
        </div>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-snug">
            {details.title}
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-semibold leading-relaxed max-w-md">
            {details.desc}
          </p>
        </div>

        <div className="h-px bg-white/[0.06] w-full mt-2" />

        {/* Action Buttons Row */}
        <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
          {/* Recovery Demo switcher */}
          <Button
            onClick={onActivateDemoMode}
            className="flex-1 h-11 bg-slate-900 border border-white/[0.06] hover:bg-slate-800 hover:border-slate-700 text-slate-200 font-bold rounded-xl tracking-wide select-none cursor-pointer"
          >
            <Database className="size-4 shrink-0 mr-2 text-indigo-400" />
            Launch Demo Mode
          </Button>

          {/* Regular input search retry */}
          <Button
            onClick={onRetry}
            className="flex-1 h-11 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-bold rounded-xl tracking-wide shadow-md active:translate-y-px select-none cursor-pointer"
          >
            <Search className="size-4 shrink-0 mr-2" />
            Try New Search
          </Button>
        </div>

      </div>

    </div>
  );
}
