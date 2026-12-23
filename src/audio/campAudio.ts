/**
 * Procedural Web Audio winter campfire & alpine breeze synthesizer.
 * Zero external audio assets; smoothly fades in/out on user toggle.
 */
export class CampAudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private fireGain: GainNode | null = null;
  private crackleTimer: number | null = null;
  private active = false;

  public setEnabled(enabled: boolean) {
    if (enabled === this.active) return;
    this.active = enabled;

    if (enabled) {
      this.start();
    } else {
      this.stop();
    }
  }

  public updateLevels(fireIntensity: number, snowIntensity: number) {
    if (!this.ctx || !this.active) return;
    const now = this.ctx.currentTime;
    if (this.fireGain) {
      this.fireGain.gain.setTargetAtTime(0.14 * fireIntensity, now, 0.15);
    }
    if (this.windFilter) {
      this.windFilter.frequency.setTargetAtTime(240 + snowIntensity * 220, now, 0.25);
    }
  }

  private start() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.buildGraph(this.ctx);
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      if (this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.55, now, 0.25);
      }
      this.scheduleCrackle();
    } catch {
      this.active = false;
    }
  }

  private stop() {
    if (this.crackleTimer !== null) {
      window.clearTimeout(this.crackleTimer);
      this.crackleTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
    }
  }

  private buildGraph(ctx: AudioContext) {
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // 2-second looping brown/pink noise buffer
    const sampleRate = ctx.sampleRate;
    const len = sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.2;
    }

    // Warm low campfire hearth rumble
    const fireSrc = ctx.createBufferSource();
    fireSrc.buffer = buffer;
    fireSrc.loop = true;
    const fireLowpass = ctx.createBiquadFilter();
    fireLowpass.type = "lowpass";
    fireLowpass.frequency.value = 180;
    const fireGain = ctx.createGain();
    fireGain.gain.value = 0.14;
    fireSrc.connect(fireLowpass).connect(fireGain).connect(master);
    fireSrc.start();
    this.fireGain = fireGain;

    // Soft alpine night breeze
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = buffer;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 380;
    windFilter.Q.value = 2.6;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.065;
    windSrc.connect(windFilter).connect(windGain).connect(master);
    windSrc.start();
    this.windFilter = windFilter;
  }

  private scheduleCrackle() {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const delayMs = 140 + Math.random() * 520;
    this.crackleTimer = window.setTimeout(() => {
      this.playCracklePop();
      this.scheduleCrackle();
    }, delayMs);
  }

  private playCracklePop() {
    if (!this.ctx || !this.masterGain || !this.active) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(900 + Math.random() * 1800, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.032);

    filter.type = "bandpass";
    filter.frequency.value = 1600 + Math.random() * 1400;
    filter.Q.value = 1.4;

    const peak = 0.04 + Math.random() * 0.08;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(filter).connect(env).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  public dispose() {
    this.active = false;
    if (this.crackleTimer !== null) {
      window.clearTimeout(this.crackleTimer);
      this.crackleTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
