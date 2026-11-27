/**
 * Synthesized sound for the Grid Guardian, timed to the animation.
 * Web Audio only: no files to download. Nothing plays until a visitor
 * turns sound on, because browsers only allow audio after a click.
 */

export interface GuardianAudio {
  context: AudioContext;
  master: GainNode;
}

export function createGuardianAudio(): GuardianAudio | null {
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  const context = new Ctor();
  const master = context.createGain();
  master.gain.value = 0.35;
  master.connect(context.destination);
  return { context, master };
}

/** Schedules one run of the soundtrack. Disconnect the returned node to silence it. */
export function playGuardianRun({ context, master }: GuardianAudio): GainNode {
  const out = context.createGain();
  out.connect(master);
  const t0 = context.currentTime + 0.05;

  const tone = (freq: number, at: number, dur: number, type: OscillatorType, vol: number, attack = 0.01, freqEnd?: number) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0 + at);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + at + dur);
    gain.gain.setValueAtTime(0.0001, t0 + at);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t0 + at);
    osc.stop(t0 + at + dur + 0.05);
  };

  const noise = (at: number, dur: number, freqStart: number, freqEnd: number, vol: number) => {
    const length = Math.floor(context.sampleRate * dur);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(freqStart, t0 + at);
    filter.frequency.exponentialRampToValueAtTime(freqEnd, t0 + at + dur);
    gain.gain.setValueAtTime(0.0001, t0 + at);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + at + dur * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    source.start(t0 + at);
    source.stop(t0 + at + dur + 0.05);
  };

  // Low hum under the whole scene
  tone(55, 0.1, 13.2, "sine", 0.14, 1.2);
  // Footsteps
  for (let t = 0.4; t < 7.4; t += 0.5) tone(90, t, 0.16, "sine", 0.5, 0.005, 38);
  // Each pylon becoming a server
  for (const t of [3.6, 5.3, 6.7]) {
    tone(660, t, 0.3, "triangle", 0.2);
    tone(990, t + 0.08, 0.35, "sine", 0.14);
  }
  // Shield up, attack incoming
  tone(300, 8.1, 0.35, "sawtooth", 0.06, 0.02, 900);
  noise(8.0, 1.2, 300, 2400, 0.3);
  // Blocked
  tone(170, 9.2, 0.9, "triangle", 0.5, 0.005);
  tone(510, 9.2, 0.6, "square", 0.06, 0.005);
  noise(9.2, 0.3, 2500, 700, 0.45);
  // Title chord
  tone(220, 10.2, 3, "sine", 0.16, 0.8);
  tone(330, 10.2, 3, "sine", 0.11, 0.8);
  tone(440, 10.5, 2.6, "sine", 0.07, 0.8);

  return out;
}
