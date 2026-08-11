"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { BUS_DRIVER_PLAYLIST, Track } from "@/data/playlist";
import YouTubeAudioPlayer from "@/components/YouTubeAudioPlayer";
import BusHornButton from "@/components/BusHornButton";
import TrackListModal from "@/components/TrackListModal";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ListMusic,
  ExternalLink,
  Radio,
  Sparkles,
  Share2,
  Check
} from "lucide-react";

export default function Home() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(85);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seekToTime, setSeekToTime] = useState<number | null>(null);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [onlineCount, setOnlineCount] = useState(42);
  const [showCopied, setShowCopied] = useState(false);
  const [isVolumeHovered, setIsVolumeHovered] = useState(false);

  const currentTrack = BUS_DRIVER_PLAYLIST[currentTrackIndex] || BUS_DRIVER_PLAYLIST[0];

  // Online listener count fluctuation effect (simulates live radio listeners)
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
      setOnlineCount((prev) => Math.max(28, Math.min(88, prev + delta)));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleNextTrack = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % BUS_DRIVER_PLAYLIST.length);
    setSeekToTime(0);
  }, []);

  const handlePrevTrack = useCallback(() => {
    setCurrentTrackIndex((prev) =>
      prev === 0 ? BUS_DRIVER_PLAYLIST.length - 1 : prev - 1
    );
    setSeekToTime(0);
  }, []);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleTimeUpdate = useCallback((curr: number, dur: number) => {
    setCurrentTime(curr);
    if (dur > 0) setDuration(dur);
  }, []);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const targetTime = ratio * (duration || 100);
    setSeekToTime(targetTime);
    setCurrentTime(targetTime);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleNextTrack();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handlePrevTrack();
      } else if (e.code === "ArrowUp") {
        e.preventDefault();
        setVolume((v) => Math.min(100, v + 10));
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        setVolume((v) => Math.max(0, v - 10));
      } else if (e.key.toLowerCase() === "m") {
        setIsMuted((m) => !m);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNextTrack, handlePrevTrack]);

  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden select-none font-sans text-white">
      {/* Background image container */}
      <div className="hero-bg fixed inset-0 -z-10 bg-black bg-cover bg-center bg-no-repeat transition-all duration-700">
        <Image
          src="/bg.jpeg"
          alt="Bus Driver Background"
          fill
          priority
          className="object-cover object-center filter brightness-[0.7] contrast-[1.05]"
        />
        {/* Dark moody gradient overlays matching saloon.wtf */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90"></div>
        <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-black/30 to-black/70"></div>
      </div>

      {/* Invisible YouTube audio stream */}
      <YouTubeAudioPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        volume={volume}
        isMuted={isMuted}
        onPlayStateChange={setIsPlaying}
        onTimeUpdate={handleTimeUpdate}
        onTrackEnd={handleNextTrack}
        seekToTime={seekToTime}
      />

      {/* TOP LEFT HEADER - Live Status Badge & Bus Horn */}
      <div className="fixed left-5 top-5 z-30 flex items-center gap-3 flex-wrap">
        <div className="inline-flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
          </span>
          <span className="tabular-nums font-semibold text-emerald-300">{onlineCount}</span>
          <span className="text-white/70">listening live</span>
        </div>

        <BusHornButton />
      </div>

      {/* TOP RIGHT HEADER - Playlist links */}
      <div className="fixed right-5 top-5 z-30 flex items-center gap-2">
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/15 px-3 py-1.5 text-xs font-medium text-white/90 hover:bg-white/15 transition shadow-lg"
          title="Share Station"
        >
          {showCopied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </>
          )}
        </button>

        {/* Spotify Link */}
        <a
          href="https://open.spotify.com/search/bus%20driver%20playlist"
          target="_blank"
          rel="noopener noreferrer"
          className="group/pill flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/15 text-xs font-medium text-white px-3 py-1.5 shadow-lg transition hover:bg-white/15 active:scale-95"
          aria-label="Open on Spotify"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span className="hidden sm:inline">Spotify</span>
          <ExternalLink className="h-3 w-3 opacity-50 group-hover/pill:opacity-90 transition" />
        </a>

        {/* YT Music Link */}
        <a
          href="https://music.youtube.com/search?q=bus+driver+bangers"
          target="_blank"
          rel="noopener noreferrer"
          className="group/pill flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/15 text-xs font-medium text-white px-3 py-1.5 shadow-lg transition hover:bg-white/15 active:scale-95"
          aria-label="Open on YouTube Music"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true">
            <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z" />
          </svg>
          <span className="hidden sm:inline">YT Music</span>
          <ExternalLink className="h-3 w-3 opacity-50 group-hover/pill:opacity-90 transition" />
        </a>
      </div>

      {/* MAIN CENTER TITLE / HERO LOGO SECTION */}
      <div className="mt-[12vh] sm:mt-[15vh] flex flex-col items-center px-6 text-center z-10 max-w-xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
          <Radio className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
          <span>SUPERFAST EXPRESS • HIGHWAY RADIO</span>
        </div>

        {/* Vintage Highway Bus Driver Saloon Title Banner */}
        <h1 className="relative group cursor-pointer" onClick={handleTogglePlay}>
          <span className="block text-4xl sm:text-6xl font-extrabold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 drop-shadow-[0_4px_24px_rgba(245,158,11,0.5)]">
            BUS DRIVER
          </span>
          <span className="block text-2xl sm:text-4xl font-black tracking-widest text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] -mt-1">
            SALOON
          </span>
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-white/75 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)] max-w-md font-medium leading-relaxed">
          90s & 2000s High-Bass Bangers playing inside Haryana Roadways & Night Express Buses on Indian Highways.
        </p>

        {currentTrack.tag && (
          <div className="mt-3 inline-block rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-medium text-amber-200 backdrop-blur-md border border-white/15">
            Now Playing Category: <span className="font-semibold text-amber-400">{currentTrack.tag}</span>
          </div>
        )}
      </div>

      {/* BOTTOM AUDIO PLAYER BAR (Saloon.wtf replica design) */}
      <div className="mb-[6vh] sm:mb-[8vh] flex w-full justify-center px-4 sm:px-6 z-20">
        <div className="w-full max-w-xl">
          <div className="group relative flex items-center gap-3 sm:gap-4 rounded-full p-2.5 sm:p-3 pr-4 sm:pr-5 bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]">
            
            {/* SPINNING VINYL RECORD THUMBNAIL */}
            <div
              onClick={() => setIsPlaylistOpen(true)}
              className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 cursor-pointer group/vinyl"
              title="Click to view playlist"
            >
              <div
                className={`h-full w-full overflow-hidden rounded-full shadow-lg ring-2 ring-white/20 transition-transform ${
                  isPlaying ? "animate-[spin_8s_linear_infinite]" : ""
                }`}
                style={{ animationPlayState: isPlaying ? "running" : "paused" }}
              >
                <img
                  src={currentTrack.coverUrl}
                  alt={`${currentTrack.title} artwork`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Vinyl center pin */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950 ring-2 ring-white/40 shadow-inner" />
              
              {/* Overlay hover cue */}
              <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover/vinyl:opacity-100 flex items-center justify-center transition-opacity">
                <ListMusic className="h-5 w-5 text-amber-300" />
              </div>
            </div>

            {/* TRACK TITLE & PROGRESS BAR */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm sm:text-[15px] font-bold text-white drop-shadow-sm">
                {currentTrack.title}
              </p>
              <p className="truncate text-xs sm:text-[13px] text-white/70">
                {currentTrack.artist}
              </p>

              {/* Seekbar Slider */}
              <div className="mt-2">
                <div
                  onClick={handleSeek}
                  className="group/bar relative h-2.5 w-full cursor-pointer py-1"
                  role="slider"
                  aria-label="Seek"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressPercent}
                >
                  <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-200 transition-all duration-150"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md opacity-0 transition-opacity group-hover/bar:opacity-100 ring-2 ring-amber-400"
                    style={{ left: `${progressPercent}%` }}
                  />
                </div>

                <div className="mt-1 flex items-center justify-between text-[11px] tabular-nums text-white/60">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>

            {/* PLAYBACK CONTROL BUTTONS */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              {/* Track list drawer button */}
              <button
                type="button"
                onClick={() => setIsPlaylistOpen(true)}
                aria-label="Open playlist"
                title="Playlist Tracks"
                className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95"
              >
                <ListMusic className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </button>

              {/* Previous track */}
              <button
                type="button"
                onClick={handlePrevTrack}
                aria-label="Previous track"
                title="Previous Track (←)"
                className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95"
              >
                <SkipBack className="h-4 w-4 sm:h-[18px] sm:w-[18px] fill-current" />
              </button>

              {/* Play / Pause button */}
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full bg-white text-black shadow-xl transition hover:scale-105 active:scale-95"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                )}
              </button>

              {/* Next track */}
              <button
                type="button"
                onClick={handleNextTrack}
                aria-label="Next track"
                title="Next Track (→)"
                className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95"
              >
                <SkipForward className="h-4 w-4 sm:h-[18px] sm:w-[18px] fill-current" />
              </button>

              {/* Volume & Mute control */}
              <div
                className="relative flex items-center"
                onMouseEnter={() => setIsVolumeHovered(true)}
                onMouseLeave={() => setIsVolumeHovered(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  title="Mute / Unmute (M)"
                  className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-rose-400" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>

                {/* Popover volume slider */}
                {isVolumeHovered && (
                  <div className="absolute bottom-11 right-0 p-2.5 rounded-2xl bg-neutral-900/90 border border-white/20 backdrop-blur-xl shadow-2xl animate-in fade-in zoom-in-95 duration-150 z-40">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        setVolume(Number(e.target.value));
                        if (isMuted) setIsMuted(false);
                      }}
                      className="h-24 w-1.5 accent-amber-400 cursor-pointer rounded-lg bg-white/20 appearance-none [writing-mode:vertical-lr] [direction:rtl]"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TRACKLIST DRAWER MODAL */}
      <TrackListModal
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        playlist={BUS_DRIVER_PLAYLIST}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onSelectTrack={(track) => {
          const index = BUS_DRIVER_PLAYLIST.findIndex((t) => t.id === track.id);
          if (index !== -1) {
            setCurrentTrackIndex(index);
            setIsPlaying(true);
          }
        }}
      />
    </main>
  );
}
