"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-8 animate-pulse select-none">
      
      {/* Search Header Skeleton */}
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-4 text-center mt-4">
        <Skeleton className="h-4 w-28 bg-white/[0.04] rounded-lg" />
        <Skeleton className="h-10 w-80 bg-white/[0.04] rounded-xl" />
        <Skeleton className="h-5 w-96 bg-white/[0.04] rounded-lg" />
        <Skeleton className="h-14 w-full bg-white/[0.04] rounded-2xl mt-4" />
      </div>

      {/* Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        {/* Left Hand: Profile & Stats Skeleton (lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="glass-panel p-8 rounded-3xl border-white/[0.08] flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <Skeleton className="size-24 rounded-full bg-white/[0.04] shrink-0" />
              <div className="flex-1 flex flex-col gap-3">
                <Skeleton className="h-8 w-44 bg-white/[0.04] rounded-xl" />
                <Skeleton className="h-4 w-28 bg-white/[0.04] rounded-lg" />
                <Skeleton className="h-12 w-full bg-white/[0.04] rounded-xl mt-1" />
              </div>
            </div>
            
            {/* Stat columns skeleton */}
            <div className="grid grid-cols-3 gap-3">
              <Skeleton className="h-16 bg-white/[0.04] rounded-2xl" />
              <Skeleton className="h-16 bg-white/[0.04] rounded-2xl" />
              <Skeleton className="h-16 bg-white/[0.04] rounded-2xl" />
            </div>

            <div className="h-px bg-white/[0.06]" />

            {/* List metadata items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Skeleton className="h-10 bg-white/[0.04] rounded-xl" />
              <Skeleton className="h-10 bg-white/[0.04] rounded-xl" />
              <Skeleton className="h-10 bg-white/[0.04] rounded-xl" />
              <Skeleton className="h-10 bg-white/[0.04] rounded-xl" />
            </div>
            
            <Skeleton className="h-11 w-full bg-white/[0.04] rounded-xl mt-2" />
          </div>
        </div>

        {/* Right Hand: Dashboard Metrics Skeleton (lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Contribution spectrum skeleton */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/[0.08] flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 bg-white/[0.04] rounded-xl" />
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-5 w-44 bg-white/[0.04] rounded-lg" />
                  <Skeleton className="h-3 w-64 bg-white/[0.04] rounded-md" />
                </div>
              </div>
              <Skeleton className="h-7 w-20 bg-white/[0.04] rounded-xl" />
            </div>
            <Skeleton className="h-28 w-full bg-white/[0.04] rounded-2xl" />
          </div>

          {/* Repos and Timeline tabs skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Repos skeleton */}
            <div className="md:col-span-7 flex flex-col gap-4">
              <Skeleton className="h-8 w-44 bg-white/[0.04] rounded-lg mb-1" />
              <div className="grid grid-cols-1 gap-4">
                <Skeleton className="h-36 bg-white/[0.04] rounded-2xl" />
                <Skeleton className="h-36 bg-white/[0.04] rounded-2xl" />
              </div>
            </div>

            {/* Timeline skeleton */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <Skeleton className="h-8 w-44 bg-white/[0.04] rounded-lg mb-1" />
              <div className="glass-panel p-6 rounded-3xl border-white/[0.08] flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-8 bg-white/[0.04] rounded-lg" />
                  <Skeleton className="h-5 w-28 bg-white/[0.04] rounded-md" />
                </div>
                <div className="space-y-6 pl-2 border-l border-white/[0.04]">
                  <div className="flex flex-col gap-2 relative">
                    <Skeleton className="size-3 rounded-full bg-white/[0.04] absolute -left-[14px] top-1" />
                    <Skeleton className="h-4 w-28 bg-white/[0.04] rounded-md" />
                    <Skeleton className="h-3 w-40 bg-white/[0.04] rounded-md" />
                  </div>
                  <div className="flex flex-col gap-2 relative">
                    <Skeleton className="size-3 rounded-full bg-white/[0.04] absolute -left-[14px] top-1" />
                    <Skeleton className="h-4 w-28 bg-white/[0.04] rounded-md" />
                    <Skeleton className="h-3 w-44 bg-white/[0.04] rounded-md" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
    </div>
  );
}
