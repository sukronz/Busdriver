"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ROTATIONS_DATA, Track } from "@/data/playlist";
import YouTubeAudioPlayer from "@/components/YouTubeAudioPlayer";
import { Play, Pause } from "lucide-react";

export default function Home() {
  const [currentRotation, setCurrentRotation] = useState<string>("highway-raat");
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
    <div className="scene">
      {/* Background image container - super clean, no styling overlays */}
      <div className="scene-bg">
        <Image
          src="/bg.jpeg"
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
      />

      {/* Topbar */}
      <div className="topbar">
        <div className="live">
          <span className="dot"></span>
          LIVE · <strong id="listenerCount">{listenerCount}</strong> on board
        </div>
        <div className="links">
          <a href="https://open.spotify.com/playlist/2AVjI8Z57bqMJVtU3V9X1Q" target="_blank" rel="noopener noreferrer">Spotify</a>
          <a href="https://music.youtube.com/playlist?list=PLTJ1PnzCWyFw" target="_blank" rel="noopener noreferrer">YT Music</a>
        </div>
      </div>

      {/* Destination route sign & rotation choices */}
      <div className="board-wrap">
        <div className="board">
          <span className="route noto-sans-devanagari-bus">बस सेवा</span>
          <span className="rotation">
            Now playing · <em id="rotationName">{ROTATIONS_DATA[currentRotation]?.hindi}</em> — {ROTATIONS_DATA[currentRotation]?.label}
          </span>
        </div>

        <div className="stops" role="tablist" aria-label="Choose a rotation">
          {Object.entries(ROTATIONS_DATA).map(([key, data]) => (
            <button
              key={key}
              className={currentRotation === key ? "active" : ""}
              onClick={() => {
                setCurrentRotation(key);
                setCurrentTrackIndex(0);
                setSeekToTime(0);
                setCurrentTime(0);
              }}
            >
              {data.hindi}
            </button>
          ))}
        </div>
      </div>

      {/* Audio player card */}
      <div className="card">
        <div className="now-row">
          <div className={`art ${isPlaying ? "playing" : ""}`} id="artBox">
            <img
              id="artImg"
              src={`https://img.youtube.com/vi/${currentTrack?.id}/hqdefault.jpg`}
              alt={currentTrack?.title}
            />
            <div className="bars">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="meta">
            <div className="title" id="trackTitle">{currentTrack?.title}</div>
            <div className="hindi noto-sans-devanagari-bus" id="trackHindi">{currentTrack?.hindi}</div>
            <div className="sub" id="trackSub">{currentTrack?.film} · {currentTrack?.year}</div>
          </div>
          <button
            className="playpause"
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
        </div>

        {/* Road progress bar slider */}
        <div className="highway">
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

        {/* Control skip buttons */}
        <div className="controls-row">
          <button className="skip" id="prevBtn" onClick={handlePrevTrack} aria-label="Previous track">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
            </svg>
          </button>
          <button
            className="skip"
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

        {/* Up next song preview */}
        <div className="upnext" id="upNext">
          Up next: <em>{nextTrack?.title}</em> — {nextTrack?.film}, {nextTrack?.year}
        </div>
      </div>

      {/* Footer credits */}
      <div className="footer">
        Audio streamed through YouTube's embedded player · all rights remain with the respective labels, composers and performers. बस सेवा, NH48 — the stretch every night bus makes. Background art generated for this concept, not a photograph of a real route.
      </div>
    </div>
  );
}
