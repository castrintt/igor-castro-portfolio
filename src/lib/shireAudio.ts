export const DEFAULT_AMBIENT_VOLUME = 0.18;

const SHIRE_PENTATONIC_FREQUENCIES = [
  293.66, // D4
  369.99, // F#4
  440.0, // A4
  493.88, // B4
  587.33, // D5
  440.0, // A4
  369.99, // F#4
  329.63, // E4
] as const;

const DRONE_FREQUENCIES = [
  { freq: 146.83, gain: 0.28, type: 'sine' as OscillatorType }, // D3
  { freq: 220.0, gain: 0.16, type: 'triangle' as OscillatorType }, // A3
  { freq: 185.0, gain: 0.08, type: 'sine' as OscillatorType }, // F#3
] as const;

type AudioContextConstructor = typeof AudioContext;

function getAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const win = window as Window & {
    AudioContext?: AudioContextConstructor;
    webkitAudioContext?: AudioContextConstructor;
  };

  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function clampVolume(volume: number): number {
  if (!Number.isFinite(volume)) {
    return DEFAULT_AMBIENT_VOLUME;
  }
  return Math.min(1, Math.max(0, volume));
}

function setGainSmoothly(
  param: AudioParam,
  target: number,
  currentTime: number,
  timeConstant = 0.08,
): void {
  if (typeof param.setTargetAtTime === 'function') {
    param.setTargetAtTime(target, currentTime, timeConstant);
  } else {
    param.value = target;
  }
}

export interface ShireAmbientEngine {
  isAvailable: () => boolean;
  start: (initialVolume?: number) => Promise<boolean>;
  stop: () => void;
  setVolume: (volume: number) => void;
  dispose: () => void;
}

export function createShireAmbientEngine(): ShireAmbientEngine {
  let context: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let filterNode: BiquadFilterNode | AudioNode | null = null;
  let droneOscillators: OscillatorNode[] = [];
  let lfoOscillator: OscillatorNode | null = null;
  let arpeggioTimer: number | null = null;
  let noteIndex = 0;
  let isRunning = false;
  let currentVolume = DEFAULT_AMBIENT_VOLUME;

  const isAvailable = (): boolean => getAudioContextConstructor() !== null;

  const clearArpeggioTimer = () => {
    if (arpeggioTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(arpeggioTimer);
      arpeggioTimer = null;
    }
  };

  const stopNodes = () => {
    clearArpeggioTimer();

    for (const osc of droneOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped oscillator nodes during cleanup
      }
    }
    droneOscillators = [];

    if (lfoOscillator) {
      try {
        lfoOscillator.stop();
        lfoOscillator.disconnect();
      } catch {
        // Ignore already-stopped LFO node during cleanup
      }
      lfoOscillator = null;
    }
  };

  const triggerHarpNote = () => {
    if (!context || !filterNode || !isRunning) {
      return;
    }

    try {
      const now = context.currentTime;
      const frequency =
        SHIRE_PENTATONIC_FREQUENCIES[
          noteIndex % SHIRE_PENTATONIC_FREQUENCIES.length
        ];
      noteIndex += 1;

      const osc = context.createOscillator();
      const noteGain = context.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      if (typeof noteGain.gain.linearRampToValueAtTime === 'function') {
        noteGain.gain.linearRampToValueAtTime(0.14, now + 0.04);
      } else {
        noteGain.gain.value = 0.14;
      }

      if (typeof noteGain.gain.exponentialRampToValueAtTime === 'function') {
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
      }

      osc.connect(noteGain);
      noteGain.connect(filterNode);

      osc.start(now);
      osc.stop(now + 2.2);
    } catch {
      // Ignore transient audio scheduling errors in restricted environments
    }
  };

  const start = async (
    initialVolume = DEFAULT_AMBIENT_VOLUME,
  ): Promise<boolean> => {
    currentVolume = clampVolume(initialVolume);

    if (isRunning && context && masterGain) {
      setGainSmoothly(masterGain.gain, currentVolume, context.currentTime);
      return true;
    }

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) {
      return false;
    }

    try {
      if (!context) {
        context = new AudioCtx();
      }

      if (context.state === 'suspended' && typeof context.resume === 'function') {
        await context.resume();
      }

      const now = context.currentTime;
      masterGain = context.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.connect(context.destination);

      if (typeof context.createBiquadFilter === 'function') {
        const lowpass = context.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.setValueAtTime(720, now);
        lowpass.Q.setValueAtTime(0.7, now);
        lowpass.connect(masterGain);
        filterNode = lowpass;

        const lfo = context.createOscillator();
        const lfoGain = context.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.08, now);
        lfoGain.gain.setValueAtTime(140, now);
        lfo.connect(lfoGain);
        lfoGain.connect(lowpass.frequency);
        lfo.start(now);
        lfoOscillator = lfo;
      } else {
        filterNode = masterGain;
      }

      for (const voice of DRONE_FREQUENCIES) {
        const osc = context.createOscillator();
        const voiceGain = context.createGain();
        osc.type = voice.type;
        osc.frequency.setValueAtTime(voice.freq, now);
        voiceGain.gain.setValueAtTime(voice.gain, now);
        osc.connect(voiceGain);
        voiceGain.connect(filterNode);
        osc.start(now);
        droneOscillators.push(osc);
      }

      setGainSmoothly(masterGain.gain, currentVolume, now, 0.25);
      isRunning = true;

      triggerHarpNote();
      if (typeof window !== 'undefined') {
        arpeggioTimer = window.setInterval(triggerHarpNote, 2200);
      }

      return true;
    } catch {
      stopNodes();
      isRunning = false;
      return false;
    }
  };

  const stop = () => {
    if (!isRunning) {
      return;
    }

    isRunning = false;
    clearArpeggioTimer();

    if (context && masterGain) {
      try {
        setGainSmoothly(masterGain.gain, 0.0001, context.currentTime, 0.06);
      } catch {
        // Ignore gain ramp errors during stop
      }
    }

    stopNodes();
  };

  const setVolume = (volume: number) => {
    currentVolume = clampVolume(volume);
    if (context && masterGain && isRunning) {
      try {
        setGainSmoothly(masterGain.gain, currentVolume, context.currentTime);
      } catch {
        // Ignore gain update errors
      }
    }
  };

  const dispose = () => {
    stop();

    if (masterGain) {
      try {
        masterGain.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      masterGain = null;
    }

    filterNode = null;

    if (context && typeof context.close === 'function') {
      try {
        void context.close().catch(() => undefined);
      } catch {
        // Ignore close errors
      }
    }
    context = null;
  };

  return {
    isAvailable,
    start,
    stop,
    setVolume,
    dispose,
  };
}
