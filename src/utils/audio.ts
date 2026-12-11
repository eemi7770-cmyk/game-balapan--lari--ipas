class SoundAndVoiceManager {
  private audioCtx: AudioContext | null = null;
  private isMuted = false;
  private currentUtteranceId = 0;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioContextCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextCtor) {
        this.audioCtx = new AudioContextCtor();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopSpeech();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public stopSpeech() {
    this.currentUtteranceId += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public speak(text: string, onEnd?: () => void, rate = 0.96) {
    if (this.isMuted || !this.isSpeechSupported()) {
      onEnd?.();
      return;
    }

    this.stopSpeech();
    const myId = this.currentUtteranceId;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = rate;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const idVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
      voices.find((v) => v.name.toLowerCase().includes('indonesia'));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onend = () => {
      if (myId === this.currentUtteranceId) {
        onEnd?.();
      }
    };
    utterance.onerror = () => {
      if (myId === this.currentUtteranceId) {
        onEnd?.();
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  public playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0
  ) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playCountdownBeep(isStart: boolean) {
    if (isStart) {
      this.playTone(880, 0.25, 'triangle', 0.2, 0);
      this.playTone(1174.66, 0.35, 'triangle', 0.22, 0.12);
    } else {
      this.playTone(523.25, 0.16, 'sine', 0.16, 0);
    }
  }

  public playFootstep() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.06);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  public playCorrect() {
    this.playTone(523.25, 0.12, 'triangle', 0.18, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.18, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.2, 0.18);
    this.playApplause(0.45);
  }

  public playWrong() {
    this.playTone(311.13, 0.18, 'sawtooth', 0.1, 0);
    this.playTone(233.08, 0.28, 'sawtooth', 0.1, 0.15);
  }

  public playApplause(durationSec = 0.8) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      // Rhythmic burst noise to resemble cheering applause
      const env = Math.sin((i / length) * Math.PI);
      const clapPulse = Math.abs(Math.sin((i / sampleRate) * 28)) > 0.35 ? 1 : 0.25;
      data[i] = (Math.random() * 2 - 1) * 0.18 * env * clapPulse;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.9;

    const gain = ctx.createGain();
    gain.gain.value = 0.22;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  public playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.13, 0.26, 0.4, 0.56, 0.72];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.5 : 0.16, 'triangle', 0.2, times[idx]);
    });
    this.playApplause(1.5);
  }
}

export const soundManager = new SoundAndVoiceManager();
