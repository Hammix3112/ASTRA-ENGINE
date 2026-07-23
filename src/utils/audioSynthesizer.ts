/**
 * Web Audio API Cosmic Soundscape Generator
 * Generates an ambient deep space synth drone with low frequency oscillations.
 */

class CosmicSoundscape {
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private isPlaying = false;

  public init() {
    if (this.audioCtx) return;
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.audioCtx = new AudioContextClass();

    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);

    // Deep space low pass filter
    this.filter = this.audioCtx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(220, this.audioCtx.currentTime);

    // Drone Oscillator 1 (Deep Sub C1 ~ 65.4Hz)
    this.osc1 = this.audioCtx.createOscillator();
    this.osc1.type = 'sine';
    this.osc1.frequency.setValueAtTime(65.41, this.audioCtx.currentTime);

    // Drone Oscillator 2 (Fifth interval + slight detune ~ 98.2Hz)
    this.osc2 = this.audioCtx.createOscillator();
    this.osc2.type = 'triangle';
    this.osc2.frequency.setValueAtTime(98.2, this.audioCtx.currentTime);

    // LFO for filter sweep
    this.lfo = this.audioCtx.createOscillator();
    this.lfo.type = 'sine';
    this.lfo.frequency.setValueAtTime(0.1, this.audioCtx.currentTime); // 10s period

    const lfoGain = this.audioCtx.createGain();
    lfoGain.gain.setValueAtTime(80, this.audioCtx.currentTime);

    this.lfo.connect(lfoGain);
    lfoGain.connect(this.filter.frequency);

    this.osc1.connect(this.filter);
    this.osc2.connect(this.filter);
    this.filter.connect(this.masterGain);
    this.masterGain.connect(this.audioCtx.destination);
  }

  public toggle(): boolean {
    if (!this.audioCtx) {
      this.init();
    }

    if (this.audioCtx?.state === 'suspended') {
      this.audioCtx.resume();
    }

    if (!this.isPlaying) {
      this.osc1?.start();
      this.osc2?.start();
      this.lfo?.start();
      this.isPlaying = true;
    } else {
      if (this.masterGain && this.audioCtx) {
        if (this.masterGain.gain.value > 0.01) {
          this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 0.5);
          setTimeout(() => {
            this.audioCtx?.suspend();
          }, 500);
          this.isPlaying = false;
        } else {
          this.masterGain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
          this.isPlaying = true;
        }
      }
    }

    return this.isPlaying;
  }

  public playPulse() {
    if (!this.audioCtx) return;
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, this.audioCtx.currentTime + 0.2);

    gain.gain.setValueAtTime(0.05, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.2);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const cosmicAudio = new CosmicSoundscape();
