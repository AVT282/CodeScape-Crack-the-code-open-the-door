class SoundManager {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(val: boolean): void {
    this.enabled = val;
  }

  private getCtx(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'triangle', delay = 0, gainVal = 0.08): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick(): void {
    this.tone(420, 0.07, 'triangle', 0, 0.06);
  }

  playClueFound(): void {
    this.tone(587.33, 0.14, 'sine', 0, 0.08);
    this.tone(880, 0.22, 'sine', 0.09, 0.08);
  }

  playTestPass(): void {
    this.tone(523.25, 0.12, 'triangle', 0, 0.08);
    this.tone(659.25, 0.16, 'triangle', 0.08, 0.08);
  }

  playError(): void {
    this.tone(210, 0.14, 'sawtooth', 0, 0.05);
    this.tone(165, 0.18, 'sawtooth', 0.1, 0.05);
  }

  playDoorOpen(): void {
    this.tone(180, 0.18, 'triangle', 0, 0.09);
    this.tone(330, 0.22, 'sine', 0.14, 0.08);
    this.tone(494, 0.28, 'sine', 0.28, 0.08);
  }

  playLevelClear(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.24, 'triangle', idx * 0.1, 0.09);
    });
  }
}

export const soundFX = new SoundManager();
