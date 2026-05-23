"use client";

import React from "react";
import { MapPin, Building, Link as LinkIcon, Calendar, Users, UserPlus, BookOpen, ExternalLink } from "lucide-react";
import { Github } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface ProfileCardProps {
  profile: {
    username: string;
    name: string;
    avatar: string;
    bio: string;
    followers: number;
    following: number;
    publicRepos: number;
    location?: string;
    company?: string;
    blog?: string;
    joinedDate?: string;
  };
}

export function ProfileCard({ profile }: ProfileCardProps) {
  // Format long URLs for website presentation
  const displayUrl = profile.blog 
    ? profile.blog.replace(/https?:\/\/(www\.)?/, "") 
    : "";

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl border-white/[0.08] p-6 md:p-8 flex flex-col gap-6 md:gap-8 select-none">
      {/* Background Neon Accent Glow inside the card */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl" />

      {/* Main Avatar and Metadata Row */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
        {/* Avatar Ring */}
        <div className="relative group shrink-0">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-600 to-cyan-500 opacity-80 blur-[2px] group-hover:opacity-100 transition-opacity duration-300" />
          <img
            src={profile.avatar}
            alt={profile.name || profile.username}
            className="relative size-24 md:size-28 rounded-full border-4 border-slate-950 object-cover"
          />
        </div>

        {/* Text Details */}
        <div className="flex-1 text-center sm:text-left flex flex-col gap-2.5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex flex-col sm:flex-row sm:items-center gap-2 justify-center sm:justify-start">
              {profile.name || profile.username}
            </h1>
            <a
              href={`https://github.com/${profile.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 font-semibold hover:text-indigo-300 hover:underline inline-flex items-center gap-1 mt-1 text-sm cursor-pointer"
            >
              @{profile.username}
              <ExternalLink className="size-3" />
            </a>
          </div>

          <p className="text-sm md:text-[15px] leading-relaxed text-slate-300 max-w-xl font-medium mt-1">
            {profile.bio || "This developer hasn't added a bio to their profile yet."}
          </p>
        </div>
      </div>

      {/* Dashboard Metrics Panels */}
      <div className="grid grid-cols-3 gap-3 relative z-10">
        <div className="bg-slate-900/40 border border-white/[0.04] p-3.5 rounded-2xl text-center group hover:bg-slate-800/45 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <BookOpen className="size-3.5 text-indigo-400" /> Repos
          </div>
          <span className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
            {profile.publicRepos}
          </span>
        </div>

        <div className="bg-slate-900/40 border border-white/[0.04] p-3.5 rounded-2xl text-center group hover:bg-slate-800/45 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Users className="size-3.5 text-cyan-400" /> Followers
          </div>
          <span className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
            {profile.followers >= 1000 
              ? `${(profile.followers / 1000).toFixed(1)}k` 
              : profile.followers}
          </span>
        </div>

        <div className="bg-slate-900/40 border border-white/[0.04] p-3.5 rounded-2xl text-center group hover:bg-slate-800/45 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <UserPlus className="size-3.5 text-violet-400" /> Following
          </div>
          <span className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
            {profile.following >= 1000 
              ? `${(profile.following / 1000).toFixed(1)}k` 
              : profile.following}
          </span>
        </div>
      </div>

      <div className="h-px bg-white/[0.06] relative z-10" />

      {/* Meta Indicators List */}
      <div className="flex flex-col gap-4 text-sm text-slate-300 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 bg-slate-950/20 border border-white/[0.02] p-2.5 rounded-xl">
            <MapPin className="size-4 shrink-0 text-slate-400" />
            <span className="font-semibold text-slate-200 truncate">
              {profile.location || "Not Available"}
            </span>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/20 border border-white/[0.02] p-2.5 rounded-xl">
            <Building className="size-4 shrink-0 text-slate-400" />
            <span className="font-semibold text-slate-200 truncate">
              {profile.company || "Not Available"}
            </span>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/20 border border-white/[0.02] p-2.5 rounded-xl">
            <LinkIcon className="size-4 shrink-0 text-slate-400" />
            {profile.blog ? (
              <a
                href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-400 hover:text-indigo-300 hover:underline truncate cursor-pointer"
              >
                {displayUrl}
              </a>
            ) : (
              <span className="font-semibold text-slate-500">Not Available</span>
            )}
          </div>

          <div className="flex items-center gap-3 bg-slate-950/20 border border-white/[0.02] p-2.5 rounded-xl">
            <Calendar className="size-4 shrink-0 text-slate-400" />
            <span className="font-semibold text-slate-200 truncate">
              Joined {profile.joinedDate || "Unknown"}
            </span>
          </div>
        </div>
      </div>

      {/* Direct GitHub Anchor Button */}
      <a
        href={`https://github.com/${profile.username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full relative z-10 group/btn mt-2 cursor-pointer"
      >
        <Button className="w-full h-11 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-semibold text-sm rounded-xl tracking-wide shadow-lg group-hover/btn:shadow-indigo-500/10 transition-all border border-indigo-400/20 cursor-pointer">
          <Github className="size-4 shrink-0 mr-2 group-hover/btn:scale-110 transition-transform" />
          View GitHub Profile
        </Button>
      </a>
    </div>
  );
}
