"use client";

import { useEffect, useRef } from "react";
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
}: YouTubeAudioPlayerProps) {
  const playerRef = useRef<any>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize YT API
  useEffect(() => {
    let isMounted = true;

    const loadYT = () => {
      if (window.YT && window.YT.Player) {
        initPlayer();
        return;
      }

      // Check if tag exists
      const existingScript = document.getElementById("yt-iframe-api");
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        if (firstScriptTag && firstScriptTag.parentNode) {
          firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        } else {
          document.head.appendChild(tag);
        }
      }

      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevReady) prevReady();
        if (isMounted) initPlayer();
      };
    };

    const initPlayer = () => {
      if (!playerContainerRef.current || playerRef.current) return;

      playerRef.current = new window.YT.Player(playerContainerRef.current, {
        height: "1",
        width: "1",
        videoId: currentTrack.youtubeId,
        playerVars: {
          autoplay: isPlaying ? 1 : 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(isMuted ? 0 : volume);
            if (isPlaying) {
              event.target.playVideo();
            }
          },
          onStateChange: (event: any) => {
            // YT.PlayerState.PLAYING = 1, PAUSED = 2, ENDED = 0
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
    };

    loadYT();

    return () => {
      isMounted = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Update track when currentTrack changes
  useEffect(() => {
    if (playerRef.current && playerRef.current.loadVideoById) {
      playerRef.current.loadVideoById(currentTrack.youtubeId);
      if (isPlaying) {
        playerRef.current.playVideo();
      }
    }
  }, [currentTrack.youtubeId]);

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
      console.warn("YouTube player action failed", e);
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
      console.warn("Volume update failed", e);
    }
  }, [volume, isMuted]);

  // Handle manual seek request
  useEffect(() => {
    if (seekToTime !== null && seekToTime !== undefined && playerRef.current && typeof playerRef.current.seekTo === "function") {
      try {
        playerRef.current.seekTo(seekToTime, true);
      } catch (e) {
        console.warn("Seek failed", e);
      }
    }
  }, [seekToTime]);

  // Interval for updating progress bar time
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
        try {
          const current = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          onTimeUpdate(current, dur);
        } catch (e) {
          // Player not fully ready
        }
      }
    }, 500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onTimeUpdate]);

  return (
    <div className="fixed -top-96 -left-96 opacity-0 pointer-events-none aria-hidden">
      <div ref={playerContainerRef} id="yt-player-element" />
    </div>
  );
}
