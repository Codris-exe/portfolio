"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.volume = 0.25;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <audio ref={audioRef} src="/zen-track.mp3" loop preload="none" />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Mute ambient audio" : "Play ambient audio"}
        aria-pressed={isPlaying}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text-secondary)] backdrop-blur-sm transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
      >
        {isPlaying ? (
          <Volume2 size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
        ) : (
          <VolumeX size={16} strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
}
