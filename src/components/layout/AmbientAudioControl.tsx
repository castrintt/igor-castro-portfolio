'use client';

import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import {
  createShireAmbientEngine,
  DEFAULT_AMBIENT_VOLUME,
  type ShireAmbientEngine,
} from '@/lib/shireAudio';

type AudioStatus = 'idle' | 'playing' | 'paused' | 'unavailable';

export function AmbientAudioControl() {
  const { dictionary } = useLocale();
  const engineRef = useRef<ShireAmbientEngine | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_AMBIENT_VOLUME);
  const [status, setStatus] = useState<AudioStatus>('idle');

  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  const getEngine = (): ShireAmbientEngine => {
    if (!engineRef.current) {
      engineRef.current = createShireAmbientEngine();
    }
    return engineRef.current;
  };

  const handleTogglePlay = async () => {
    const engine = getEngine();

    if (isPlaying) {
      engine.stop();
      setIsPlaying(false);
      setStatus('paused');
      return;
    }

    const effectiveVolume = isMuted ? 0 : volume;
    const started = await engine.start(effectiveVolume);

    if (!started) {
      setIsPlaying(false);
      setStatus('unavailable');
      return;
    }

    setIsPlaying(true);
    setStatus('playing');
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    const restoredVolume =
      !nextMuted && volume === 0 ? DEFAULT_AMBIENT_VOLUME : volume;

    if (!nextMuted && volume === 0) {
      setVolume(DEFAULT_AMBIENT_VOLUME);
    }

    setIsMuted(nextMuted);

    if (isPlaying) {
      getEngine().setVolume(nextMuted ? 0 : restoredVolume);
    }
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number.parseFloat(event.target.value);
    if (!Number.isFinite(nextVolume)) {
      return;
    }

    const clamped = Math.min(1, Math.max(0, nextVolume));
    setVolume(clamped);

    const nextMuted = clamped === 0;
    setIsMuted(nextMuted);

    if (isPlaying) {
      getEngine().setVolume(clamped);
    }
  };

  const statusMessage =
    status === 'playing'
      ? dictionary.audio.statusPlaying
      : status === 'paused'
        ? dictionary.audio.statusPaused
        : status === 'unavailable'
          ? dictionary.audio.unavailable
          : '';

  return (
    <div
      className="flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-low px-2 py-1"
      role="group"
      aria-label={dictionary.audio.label}
    >
      <button
        type="button"
        onClick={() => void handleTogglePlay()}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? dictionary.audio.pause : dictionary.audio.play
        }
        className="inline-flex h-6 w-6 items-center justify-center rounded text-primary transition-colors duration-200 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={handleToggleMute}
        aria-pressed={isMuted}
        aria-label={isMuted ? dictionary.audio.unmute : dictionary.audio.mute}
        className="inline-flex h-6 w-6 items-center justify-center rounded text-on-surface-variant transition-colors duration-200 hover:bg-surface-container hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={isMuted ? 0 : volume}
        onChange={handleVolumeChange}
        aria-label={dictionary.audio.volumeLabel}
        className="hidden h-1 w-14 cursor-pointer accent-primary sm:block"
      />

      <span role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </span>
    </div>
  );
}
