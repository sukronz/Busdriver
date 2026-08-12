"use client";

import { useEffect, useRef, useState } from "react";
import { Track } from "@/data/playlist";

interface YouTubeAudioPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  volume: number; // 0 to 100
  isMuted: boolean;
  onPlayStateChange: (playing: boolean) => void;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onTrackEnd: () => void;
  seekToTime?: number | null;
  onSeekComplete?: () => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: any;
  }
}

export default function YouTubeAudioPlayer({
  currentTrack,
  isPlaying,
  volume,
  isMuted,
  onPlayStateChange,
  onTimeUpdate,
  onTrackEnd,
  seekToTime,
  onSeekComplete,
}: YouTubeAudioPlayerProps) {
  const playerRef = useRef<any>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [apiReady, setApiReady] = useState(false);

  // Load YouTube IFrame API script
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setApiReady(true);
      return;
    }

    // Register callback
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousCallback) previousCallback();
      setApiReady(true);
    };

    // Check if script already injected
    if (!document.getElementById("yt-iframe-api-script")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api-script";
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }
    }

    // Safety polling in case callback fails
    const checkInterval = setInterval(() => {
      if (window.YT && window.YT.Player) {
        setApiReady(true);
        clearInterval(checkInterval);
      }
    }, 200);

    return () => {
      clearInterval(checkInterval);
    };
  }, []);

  // Initialize YT.Player when API is ready and container exists
  useEffect(() => {
    if (!apiReady || !playerContainerRef.current || playerRef.current) return;

    const origin = typeof window !== "undefined" ? window.location.origin : "";

    playerRef.current = new window.YT.Player(playerContainerRef.current, {
      height: "200",
      width: "300",
      videoId: currentTrack.id,
      playerVars: {
        autoplay: isPlaying ? 1 : 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        origin: origin,
      },
      events: {
        onReady: (event: any) => {
          event.target.setVolume(isMuted ? 0 : volume);
          if (isPlaying) {
            event.target.playVideo();
          }
        },
        onStateChange: (event: any) => {
          // YT.PlayerState: PLAYING = 1, PAUSED = 2, ENDED = 0
          if (event.data === 1) {
            onPlayStateChange(true);
          } else if (event.data === 2) {
            onPlayStateChange(false);
          } else if (event.data === 0) {
            onTrackEnd();
          }
        },
      },
    });

    return () => {
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch (e) {
          console.warn("Destroy player failed", e);
        }
        playerRef.current = null;
      }
    };
  }, [apiReady]);

  // Update track when currentTrack changes
  useEffect(() => {
    if (playerRef.current) {
      try {
        if (isPlaying) {
          if (typeof playerRef.current.loadVideoById === "function") {
            playerRef.current.loadVideoById({
              videoId: currentTrack.id,
              startSeconds: 0,
            });
          }
        } else {
          if (typeof playerRef.current.cueVideoById === "function") {
            playerRef.current.cueVideoById({
              videoId: currentTrack.id,
              startSeconds: 0,
            });
          }
        }
      } catch (e) {
        console.warn("Change track failed", e);
      }
    }
  }, [currentTrack.id]);

  // Sync play/pause state
  useEffect(() => {
    if (!playerRef.current || typeof playerRef.current.playVideo !== "function") return;
    try {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch (e) {
      console.warn("Play/pause sync failed", e);
    }
  }, [isPlaying]);

  // Sync volume & mute
  useEffect(() => {
    if (!playerRef.current || typeof playerRef.current.setVolume !== "function") return;
    try {
      if (isMuted) {
        playerRef.current.setVolume(0);
      } else {
        playerRef.current.setVolume(volume);
      }
    } catch (e) {
      console.warn("Volume sync failed", e);
    }
  }, [volume, isMuted]);

  // Handle manual seek request
  useEffect(() => {
    if (seekToTime !== null && seekToTime !== undefined && playerRef.current && typeof playerRef.current.seekTo === "function") {
      try {
        playerRef.current.seekTo(seekToTime, true);
        if (onSeekComplete) {
          onSeekComplete();
        }
      } catch (e) {
        console.warn("Seek failed", e);
      }
    }
  }, [seekToTime, onSeekComplete]);

  // Interval for updating progress bar time
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
        try {
          const current = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          if (dur > 0) {
            onTimeUpdate(current, dur);
          }
        } catch (e) {
          // Ignore if player not fully ready
        }
      }
    }, 500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onTimeUpdate]);

  return (
    <div className="fixed -left-[9999px] top-0 w-[300px] h-[200px] pointer-events-none">
      <div ref={playerContainerRef} id="yt-player-element" />
    </div>
  );
}
