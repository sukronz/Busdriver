"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ROTATIONS_DATA, Track } from "@/data/playlist";
import YouTubeAudioPlayer from "@/components/YouTubeAudioPlayer";
import { Play, Pause } from "lucide-react";

export default function Home() {
  const [currentRotation, setCurrentRotation] = useState<string>("bus-driver-playlist");
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [seekToTime, setSeekToTime] = useState<number | null>(null);
  const [listenerCount, setListenerCount] = useState<number>(128);

  const playlist = ROTATIONS_DATA[currentRotation]?.tracks || [];
  const currentTrack = playlist[currentTrackIndex] || playlist[0];
  const nextTrack = playlist[(currentTrackIndex + 1) % playlist.length] || playlist[0];

  const roadBarRef = useRef<HTMLDivElement>(null);

  // Gentle live board listener count drifting (cosmetic)
  useEffect(() => {
    const interval = setInterval(() => {
      const base = 128;
      const wobble = Math.floor(Math.sin(Date.now() / 9000) * 14) + Math.floor(Math.random() * 5);
      setListenerCount(Math.max(60, base + wobble));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleNextTrack = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
    setSeekToTime(0);
    setCurrentTime(0);
  }, [playlist.length]);

  const handlePrevTrack = useCallback(() => {
    setCurrentTrackIndex((prev) =>
      prev === 0 ? playlist.length - 1 : prev - 1
    );
    setSeekToTime(0);
    setCurrentTime(0);
  }, [playlist.length]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleTimeUpdate = useCallback((curr: number, dur: number) => {
    setCurrentTime(curr);
    if (dur > 0) setDuration(dur);
  }, []);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!roadBarRef.current) return;
    const rect = roadBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const targetTime = ratio * (duration || 100);
    setSeekToTime(targetTime);
    setCurrentTime(targetTime);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        if (e.shiftKey) {
          handleNextTrack();
        } else {
          setSeekToTime(Math.min(duration, currentTime + 5));
        }
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        if (e.shiftKey) {
          handlePrevTrack();
        } else {
          setSeekToTime(Math.max(0, currentTime - 5));
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentTime, duration, handleNextTrack, handlePrevTrack]);

  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      <div className="scene">
        {/* Background image container - super clean, no styling overlays */}
        <div className="scene-bg">
          <Image
            src="/ChatGPT Image Aug 12, 2026, 01_42_30 AM.png"
            alt="Bus Driver Background"
            fill
            priority
          />
        </div>

        <div className="grain"></div>

        {/* Invisible YouTube Audio Stream */}
        <YouTubeAudioPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          volume={85}
          isMuted={false}
          onPlayStateChange={setIsPlaying}
          onTimeUpdate={handleTimeUpdate}
          onTrackEnd={handleNextTrack}
          seekToTime={seekToTime}
          onSeekComplete={() => setSeekToTime(null)}
        />

        {/* Topbar */}
        <div className="topbar">
          <div className="logo-wrap">
            <Image
              src="/Wine Bottle Sticker in Orange Maroon Bold Style.png"
              alt="Bus Driver Saloon Logo"
              width={40}
              height={40}
              className="web-logo"
            />
          </div>
          <div className="live">
            <span className="dot"></span>
            LIVE · <strong id="listenerCount">{listenerCount}</strong> on board
          </div>
          <div className="links">
            <a href="https://www.linkedin.com/in/saksham039/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              LinkedIn
            </a>
            <a href="https://music.youtube.com/playlist?list=PL0umg_TNpoZTTdZVIi5tfX69pRmoMFGna" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
              </svg>
              YT Music
            </a>
          </div>
        </div>

        {/* Destination route sign & rotation choices */}
        {/* <div className="board-wrap">

          <span className="route noto-sans-devanagari-bus">बस सेवा</span>




        </div> */}

        {/* Audio player strip */}
        <div className="player-strip">
          {/* Playback Controls Group */}
          <div className="controls-group">
            <button className="skip-btn" id="prevBtn" onClick={handlePrevTrack} aria-label="Previous track">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
              </svg>
            </button>
            <button
              className="playpause-btn"
              id="playBtn"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <svg id="playIcon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                </svg>
              ) : (
                <svg id="playIcon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <button
              className="skip-btn"
              id="nextBtn"
              onClick={handleNextTrack}
              aria-label="Next track"
              style={{ transform: "scaleX(-1)" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
              </svg>
            </button>
          </div>

          {/* Track Info Group */}
          <div className="track-info">
            <div className="track-title-row">
              <span className="title noto-sans-devanagari-bus" id="trackTitle">
                {currentTrack?.hindi}
              </span>
            </div>
            <div className="track-sub" id="trackSub">
              {currentTrack?.film} · {currentTrack?.year}
            </div>
          </div>

          {/* Progress Group */}
          <div className="progress-group">
            <span className="time" id="curTime">{formatTime(currentTime)}</span>
            <div
              ref={roadBarRef}
              className="road"
              onClick={handleSeek}
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progressPercent)}
              tabIndex={0}
            >
              <div className="shoulder"></div>
              <div className="lane" style={{ width: `${progressPercent}%` }} id="laneFill"></div>
              <div className="bus-marker" style={{ left: `${progressPercent}%` }} id="busMarker">
                🚌
              </div>
            </div>
            <span className="time" id="durTime">{formatTime(duration)}</span>
          </div>
        </div>


      </div>{/* Footer credits */}
    </>
  );
}
