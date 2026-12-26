import React, { createContext, useContext, useRef, useState, useEffect, useCallback } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  hasInteracted: boolean;
  audioAvailable: boolean;
  startAudioAfterInteraction: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const playPendingRef = useRef(false);
  const isMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(true);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeVolumeIn = useCallback(
    (audio: HTMLAudioElement, target = 0.9, durationMs = 600) => {
      clearFade();
      try {
        audio.volume = 0.55;
        const startTime = Date.now();
        fadeTimerRef.current = window.setInterval(() => {
          const progress = Math.min(1, (Date.now() - startTime) / durationMs);
          try {
            audio.volume = 0.55 + (target - 0.55) * progress;
          } catch {
            clearFade();
          }
          if (progress >= 1) {
            clearFade();
          }
        }, 40);
      } catch {
        // Mobile Safari restricts programmatic volume changes; plays at system volume
      }
    },
    [clearFade],
  );

  const attemptPlaySync = useCallback(
    (fromUserGesture: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (userPausedRef.current && !fromUserGesture) return;

      if (!audio.paused && !audio.ended) {
        isPlayingRef.current = true;
        setIsPlaying(true);
        return;
      }

      if (playPendingRef.current) return;

      if (fromUserGesture) {
        setHasInteracted(true);
        userPausedRef.current = false;
      }

      audio.muted = isMutedRef.current;
      playPendingRef.current = true;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            playPendingRef.current = false;
            isPlayingRef.current = true;
            setAudioAvailable(true);
            setIsPlaying(true);
            fadeVolumeIn(audio);
          })
          .catch((err: unknown) => {
            playPendingRef.current = false;
            isPlayingRef.current = false;
            setIsPlaying(false);
            const errorName = err instanceof DOMException ? err.name : '';
            if (errorName === 'NotAllowedError' || errorName === 'AbortError') {
              return;
            }
          });
      } else {
        playPendingRef.current = false;
      }
    },
    [fadeVolumeIn],
  );

  // Run once on mount: attempt autoplay if browser permits, and unlock on very first user gesture anywhere
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    attemptPlaySync(false);

    const events: Array<keyof WindowEventMap> = ['touchend', 'pointerup', 'click', 'keydown'];

    const removeGestureListeners = () => {
      events.forEach((evt) => {
        window.removeEventListener(evt, handleFirstGesture, { capture: true });
      });
    };

    const handleFirstGesture = () => {
      if (userPausedRef.current || isPlayingRef.current) {
        removeGestureListeners();
        return;
      }
      attemptPlaySync(true);
    };

    events.forEach((evt) => {
      window.addEventListener(evt, handleFirstGesture, { capture: true, passive: true });
    });

    return () => {
      clearFade();
      removeGestureListeners();
    };
  }, [attemptPlaySync, clearFade]);

  const startAudioAfterInteraction = useCallback(() => {
    attemptPlaySync(true);
  }, [attemptPlaySync]);

  const togglePlay = useCallback(async () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.ended) {
      userPausedRef.current = true;
      clearFade();
      audio.pause();
      isPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    try {
      audio.muted = isMutedRef.current;
      await audio.play();
      isPlayingRef.current = true;
      setAudioAvailable(true);
      setIsPlaying(true);
      fadeVolumeIn(audio, 0.9, 500);
    } catch {
      isPlayingRef.current = false;
      setIsPlaying(false);
    }
  }, [clearFade, fadeVolumeIn]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        hasInteracted,
        audioAvailable,
        startAudioAfterInteraction,
        togglePlay,
        toggleMute,
      }}
    >
      {/* Persistent DOM <audio> element ensures reliable playback on iOS Safari, Android & WhatsApp WebViews */}
      <audio
        ref={audioRef}
        src={WEDDING_DATA.audio.src}
        loop
        preload="auto"
        playsInline
        onPlay={() => {
          isPlayingRef.current = true;
          setIsPlaying(true);
          setAudioAvailable(true);
        }}
        onPause={() => {
          isPlayingRef.current = false;
          setIsPlaying(false);
        }}
        onEnded={() => {
          isPlayingRef.current = false;
          setIsPlaying(false);
        }}
        onCanPlay={() => setAudioAvailable(true)}
        onError={() => {
          isPlayingRef.current = false;
          setAudioAvailable(false);
          setIsPlaying(false);
        }}
        aria-hidden="true"
      />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioPlayer(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioProvider');
  }
  return ctx;
}
