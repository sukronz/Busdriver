"use client";

import { useState } from "react";
import { Track } from "@/data/playlist";
import { X, Search, Play, Music, Sparkles, Disc } from "lucide-react";

interface TrackListModalProps {
  isOpen: boolean;
  onClose: () => void;
  playlist: Track[];
  currentTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
}

export default function TrackListModal({
  isOpen,
  onClose,
  playlist,
  currentTrack,
  isPlaying,
  onSelectTrack,
}: TrackListModalProps) {
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const filtered = playlist.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.artist.toLowerCase().includes(search.toLowerCase()) ||
      (t.tag && t.tag.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col rounded-3xl bg-neutral-900/90 border border-white/15 shadow-2xl shadow-black/80 overflow-hidden text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Disc className="h-5 w-5 animate-spin" style={{ animationDuration: "6s" }} />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-wide">Bus Express Playlist</h2>
              <p className="text-xs text-white/60">{playlist.length} highway bangers curated</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-white/10 bg-black/20">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <input
              type="text"
              placeholder="Search songs, artists, tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-white/10 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/40 border border-white/10 focus:border-amber-400/60 focus:outline-none transition"
            />
          </div>
        </div>

        {/* Track list */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin scrollbar-thumb-white/20">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-white/50">
              No bus bangers found matching "{search}"
            </div>
          ) : (
            filtered.map((track, idx) => {
              const isSelected = track.id === currentTrack.id;
              return (
                <div
                  key={track.id}
                  onClick={() => {
                    onSelectTrack(track);
                    onClose();
                  }}
                  className={`group relative flex items-center gap-3.5 rounded-2xl p-2.5 transition cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-amber-500/20 to-amber-900/20 border border-amber-500/40 text-amber-200"
                      : "hover:bg-white/10 border border-transparent text-white/90"
                  }`}
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-neutral-800 shadow-md">
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {isSelected ? (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        {isPlaying ? (
                          <div className="flex items-end gap-0.5 h-4">
                            <span className="w-1 bg-amber-400 animate-[bounce_0.6s_infinite_100ms] h-full" />
                            <span className="w-1 bg-amber-400 animate-[bounce_0.6s_infinite_300ms] h-2/3" />
                            <span className="w-1 bg-amber-400 animate-[bounce_0.6s_infinite_200ms] h-4/5" />
                          </div>
                        ) : (
                          <Play className="h-5 w-5 fill-amber-400 text-amber-400" />
                        )}
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Play className="h-5 w-5 fill-white text-white" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold">{track.title}</p>
                      {track.tag && (
                        <span className="hidden sm:inline-block rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-amber-300/80 font-medium shrink-0">
                          {track.tag}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-white/60">{track.artist}</p>
                  </div>

                  <div className="text-right text-xs tabular-nums text-white/50 pr-2">
                    {track.duration}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 border-t border-white/10 bg-black/40 text-center text-xs text-white/40">
          Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 font-mono text-[10px]">Space</kbd> to Play/Pause, <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 font-mono text-[10px]">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 font-mono text-[10px]">→</kbd> to Skip
        </div>
      </div>
    </div>
  );
}
