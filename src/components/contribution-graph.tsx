"use client";

import React, { useState } from "react";
import { Sparkles, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContributionGraphProps {
  contributions?: { date: string; count: number }[];
  username: string;
}

export function ContributionGraph({ contributions, username }: ContributionGraphProps) {
  const [hoveredCell, setHoveredCell] = useState<{ date: string; count: number } | null>(null);

  // Generate fallback contributions if none exist (standard 365 days)
  const defaultContributions = React.useMemo(() => {
    if (contributions && contributions.length > 0) return contributions;
    return Array.from({ length: 365 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (364 - i));
      const count = Math.random() > 0.45 ? Math.floor(Math.random() * 9) : 0;
      return { date: d.toISOString().split("T")[0], count };
    });
  }, [contributions]);

  // Group contributions into 53 columns (weeks), each containing 7 days
  const weeks = React.useMemo(() => {
    const tempWeeks: { date: string; count: number }[][] = [];
    let currentWeek: { date: string; count: number }[] = [];

    defaultContributions.forEach((day, idx) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || idx === defaultContributions.length - 1) {
        tempWeeks.push(currentWeek);
        currentWeek = [];
      }
    });

    return tempWeeks;
  }, [defaultContributions]);

  // Calculate stats
  const totalContributions = defaultContributions.reduce((acc, curr) => acc + curr.count, 0);
  const busiestDay = defaultContributions.reduce(
    (max, curr) => (curr.count > max.count ? curr : max),
    { date: "", count: 0 }
  );

  // Map count to color shades
  const getCellColorClass = (count: number) => {
    if (count === 0) return "bg-white/[0.03] border-white/[0.01]";
    if (count <= 2) return "bg-indigo-500/20 border-indigo-400/10";
    if (count <= 4) return "bg-indigo-500/45 border-indigo-400/20";
    if (count <= 6) return "bg-indigo-500/70 border-indigo-400/35";
    return "bg-cyan-500 border-cyan-300/30 shadow-[0_0_6px_rgba(6,182,212,0.4)]";
  };

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="glass-panel rounded-3xl border-white/[0.08] p-6 md:p-8 flex flex-col gap-6 select-none relative overflow-hidden">
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-24 bg-cyan-500/5 rounded-full blur-[80px]" />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-400/10 text-indigo-400 shadow-md">
            <CalendarDays className="size-5" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white leading-tight">Contribution Spectrum</h2>
            <p className="text-xs text-slate-400 font-medium">Activity matrix over the past 12 months</p>
          </div>
        </div>

        {/* Dynamic Aggregated Stats */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="px-3.5 py-1.5 rounded-xl bg-slate-900/40 border border-white/[0.04]">
            <span className="text-slate-400">Total:</span>{" "}
            <span className="text-white font-extrabold">{totalContributions}</span>
          </div>
          {busiestDay.count > 0 && (
            <div className="px-3.5 py-1.5 rounded-xl bg-slate-900/40 border border-white/[0.04] hidden sm:block">
              <span className="text-slate-400">Busiest Day:</span>{" "}
              <span className="text-cyan-400 font-extrabold">{busiestDay.count} commits</span>
            </div>
          )}
        </div>
      </div>

      {/* Contribution Heatmap Container */}
      <div className="relative z-10 w-full overflow-x-auto pb-2 scrollbar-none">
        <div className="min-w-[640px] flex flex-col gap-2">
          {/* Months Headers */}
          <div className="flex justify-between pl-8 pr-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
            {months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <div className="flex gap-2">
            {/* Weekdays Labels */}
            <div className="flex flex-col justify-between text-[9px] font-bold tracking-wider text-slate-500 pr-2 uppercase select-none w-6 text-right">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Grid Matrix */}
            <div className="flex-1 flex gap-[3.5px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3.5px]">
                  {week.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      className={cn(
                        "size-3 rounded-[3px] border transition-all duration-150 cursor-crosshair",
                        getCellColorClass(day.count)
                      )}
                      onMouseEnter={() => setHoveredCell(day)}
                      onMouseLeave={() => setHoveredCell(null)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Graph Footer Legend */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.04] pt-4 mt-1 select-none">
        {/* Dynamic Tooltip info */}
        <div className="h-6 flex items-center">
          {hoveredCell ? (
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-slate-900/60 border border-white/[0.04] px-3 py-1 rounded-xl backdrop-blur-md animate-fade-in">
              <Sparkles className="size-3.5 text-indigo-400" />
              <span>
                {hoveredCell.count === 0 ? "No" : hoveredCell.count}{" "}
                {hoveredCell.count === 1 ? "contribution" : "contributions"} on{" "}
                {new Date(hoveredCell.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          ) : (
            <span className="text-xs text-slate-500 font-semibold italic">Hover over cells for activity details</span>
          )}
        </div>

        {/* Legend block */}
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 tracking-wider">
          <span>LESS</span>
          <div className="flex gap-[3.5px]">
            <span className="size-2.5 rounded-[2px] bg-white/[0.03] border border-white/[0.02]" />
            <span className="size-2.5 rounded-[2px] bg-indigo-500/20 border border-indigo-400/10" />
            <span className="size-2.5 rounded-[2px] bg-indigo-500/45 border border-indigo-400/20" />
            <span className="size-2.5 rounded-[2px] bg-indigo-500/70 border border-indigo-400/35" />
            <span className="size-2.5 rounded-[2px] bg-cyan-500 border border-cyan-300/30" />
          </div>
          <span>MORE</span>
        </div>
      </div>
    </div>
  );
}
