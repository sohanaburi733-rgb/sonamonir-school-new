// Gentle Web Audio API marimba/xylophone chime synthesizer + Web Speech API wrapper
// Ensures crisp audio feedback even when a browser does not have Bengali TTS installed.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSoftChime(frequency = 523.25, duration = 0.18): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio context restrictions
  }
}

export function playSuccessMelody(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    window.setTimeout(() => {
      playSoftChime(freq, 0.22);
    }, idx * 95);
  });
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  lang: 'bn' | 'en' = 'bn',
  onEnd?: () => void
): void {
  playSoftChime(lang === 'bn' ? 587.33 : 659.25, 0.14);

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) {
      globalThis.setTimeout(onEnd, 1200);
    }
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);

  const voices = window.speechSynthesis.getVoices();
  if (lang === 'bn') {
    const bnVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('bn-bd')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('bn'));
    if (bnVoice) {
      utterance.voice = bnVoice;
    }
    utterance.lang = bnVoice?.lang || 'bn-BD';
  } else {
    const enVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (enVoice) {
      utterance.voice = enVoice;
    }
    utterance.lang = enVoice?.lang || 'en-US';
  }

  utterance.rate = 0.85;
  utterance.pitch = 1.08;

  if (onEnd) {
    let finished = false;
    const finishOnce = () => {
      if (!finished) {
        finished = true;
        onEnd();
      }
    };
    utterance.onend = finishOnce;
    utterance.onerror = finishOnce;
  }

  window.speechSynthesis.speak(utterance);
}
