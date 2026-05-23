"use client";

import React from "react";
import { Star, GitFork, ArrowUpRight, FolderGit2 } from "lucide-react";
import { RepoData } from "@/lib/demo-data";

interface RepoCardsProps {
  repos: RepoData[];
}

// GitHub Language colors mapping
const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  C: "#555555",
  "C++": "#f34b7d",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Ruby: "#701516",
  Java: "#b07219",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  Nginx: "#009639",
};

export function RepoCards({ repos }: RepoCardsProps) {
  if (!repos || repos.length === 0) {
    return (
      <div className="glass-panel p-8 text-center rounded-3xl border-white/[0.08] select-none">
        <FolderGit2 className="size-8 mx-auto text-slate-500 mb-2" />
        <p className="text-slate-400 text-sm font-semibold">No popular repositories found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {repos.map((repo, idx) => {
        const langColor = LANGUAGE_COLORS[repo.language] || "#8b949e";
        
        return (
          <a
            key={repo.id || idx}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel-interactive rounded-2xl p-5 border-white/[0.06] flex flex-col justify-between min-h-[140px] group cursor-pointer"
          >
            <div>
              {/* Header Info */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-bold text-[15px] text-white group-hover:text-indigo-400 transition-colors flex items-center gap-1.5 truncate">
                  <FolderGit2 className="size-4 shrink-0 text-indigo-400" />
                  {repo.name}
                </h3>
                <span className="shrink-0 p-1 rounded-md bg-white/[0.04] border border-white/[0.05] group-hover:bg-indigo-500/10 group-hover:border-indigo-400/20 transition-all duration-300">
                  <ArrowUpRight className="size-3.5 text-slate-400 group-hover:text-indigo-300 group-hover:translate-x-px group-hover:-translate-y-px transition-transform duration-300" />
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4 font-medium">
                {repo.description || "No description provided for this repository."}
              </p>
            </div>

            {/* Repository Footer Metadata */}
            <div className="flex items-center justify-between text-xs mt-auto pt-2 border-t border-white/[0.03]">
              {/* Language Marker */}
              <div className="flex items-center gap-2">
                <span 
                  className="size-2.5 rounded-full shrink-0 animate-pulse" 
                  style={{ backgroundColor: langColor, boxShadow: `0 0 8px ${langColor}60` }}
                />
                <span className="font-semibold text-slate-300">{repo.language || "Unknown"}</span>
              </div>

              {/* Stats Row */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-slate-400 font-semibold" title={`${repo.stars} Stars`}>
                  <Star className="size-3.5 text-amber-400 fill-amber-400/10 shrink-0" />
                  <span>{repo.stars >= 1000 ? `${(repo.stars / 1000).toFixed(1)}k` : repo.stars}</span>
                </div>

                <div className="flex items-center gap-1 text-slate-400 font-semibold" title={`${repo.forks} Forks`}>
                  <GitFork className="size-3.5 text-cyan-400 shrink-0" />
                  <span>{repo.forks >= 1000 ? `${(repo.forks / 1000).toFixed(1)}k` : repo.forks}</span>
                </div>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
