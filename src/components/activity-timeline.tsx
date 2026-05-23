"use client";

import React from "react";
import { GitCommit, GitPullRequest, HelpCircle, Code, Star, GitBranch, MessageSquareDot } from "lucide-react";
import { ActivityEvent } from "@/lib/demo-data";

interface ActivityTimelineProps {
  events: ActivityEvent[];
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  // Render appropriate icons based on GitHub event type
  const getEventIcon = (type: string) => {
    switch (type) {
      case "PushEvent":
        return <GitCommit className="size-4 text-emerald-400" />;
      case "PullRequestEvent":
        return <GitPullRequest className="size-4 text-indigo-400" />;
      case "IssuesEvent":
        return <MessageSquareDot className="size-4 text-rose-400" />;
      case "CreateEvent":
        return <GitBranch className="size-4 text-cyan-400" />;
      case "WatchEvent":
        return <Star className="size-4 text-amber-400 fill-amber-400/20" />;
      default:
        return <Code className="size-4 text-slate-400" />;
    }
  };

  const getEventBadgeClass = (type: string) => {
    switch (type) {
      case "PushEvent":
        return "bg-emerald-500/10 border-emerald-500/20 text-emerald-300";
      case "PullRequestEvent":
        return "bg-indigo-500/10 border-indigo-500/20 text-indigo-300";
      case "IssuesEvent":
        return "bg-rose-500/10 border-rose-500/20 text-rose-300";
      case "CreateEvent":
        return "bg-cyan-500/10 border-cyan-500/20 text-cyan-300";
      case "WatchEvent":
        return "bg-amber-500/10 border-amber-500/20 text-amber-300";
      default:
        return "bg-slate-900/60 border-white/[0.05] text-slate-300";
    }
  };

  const formatEventName = (type: string) => {
    switch (type) {
      case "PushEvent":
        return "Commit Push";
      case "PullRequestEvent":
        return "Pull Request";
      case "IssuesEvent":
        return "Issue Action";
      case "CreateEvent":
        return "Branch Created";
      case "WatchEvent":
        return "Starred Repo";
      default:
        return "Action Log";
    }
  };

  if (!events || events.length === 0) {
    return (
      <div className="glass-panel p-8 text-center rounded-3xl border-white/[0.08] select-none">
        <HelpCircle className="size-8 mx-auto text-slate-500 mb-2" />
        <p className="text-slate-400 text-sm font-semibold">No recent public activity logs.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-3xl border-white/[0.08] p-6 md:p-8 flex flex-col gap-6 select-none relative overflow-hidden h-full">
      {/* Background Ambient Glow inside card */}
      <div className="absolute bottom-0 right-0 translate-y-1/3 translate-x-1/3 w-36 h-36 bg-indigo-500/5 rounded-full blur-[60px]" />

      {/* Header Info */}
      <div className="flex items-center gap-3 relative z-10">
        <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-400/10 text-violet-400 shadow-md">
          <GitCommit className="size-5" />
        </div>
        <div>
          <h2 className="font-extrabold text-lg text-white leading-tight">Radar & Activity logs</h2>
          <p className="text-xs text-slate-400 font-medium">Real-time public events feed</p>
        </div>
      </div>

      {/* Activity Timeline list */}
      <div className="relative border-l border-white/[0.06] ml-3 pl-6 space-y-6 relative z-10 py-1 max-h-[460px] overflow-y-auto pr-1">
        {events.map((event, idx) => (
          <div key={event.id || idx} className="relative group">
            {/* Timeline Dot with matching color */}
            <div className="absolute -left-[35px] top-1.5 flex items-center justify-center size-5.5 rounded-lg bg-slate-950 border border-white/[0.08] group-hover:border-indigo-400/50 shadow-md transition-all duration-300">
              {getEventIcon(event.type)}
            </div>

            {/* Event Content Box */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border select-none ${getEventBadgeClass(event.type)}`}>
                  {formatEventName(event.type)}
                </span>
                <span className="text-[10px] font-bold text-slate-500 tracking-wide">{event.date}</span>
              </div>

              <div className="text-xs font-semibold text-slate-200 mt-1 select-all break-words">
                {event.detail}
              </div>

              <a
                href={`https://github.com/${event.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-slate-400 hover:text-indigo-400 hover:underline transition-colors mt-0.5 inline-flex w-max cursor-pointer"
              >
                in {event.repo}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
