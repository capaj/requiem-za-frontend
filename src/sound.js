// A little municipal-radio brass band and a camera shutter. All timings
// are in audio-clock seconds, so rewinding stops a cue immediately.
export function createSound() {
  let context;
  let enabled = false;
  let active;

  function stop() {
    if (!active) return;
    const {output, sources} = active;
    active = undefined;
    output.disconnect();
    for (const source of sources) {
      source.onended = null;
      try { source.stop(); } catch { /* The source may have just finished. */ }
      source.disconnect();
    }
    sources.clear();
  }

  function toggle() {
    if (enabled) {
      enabled = false;
      stop();
      return false;
    }
    try {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) return false;
      context ??= new Audio();
      if (context.state === 'closed') return false;
      enabled = true;
      if (context.state !== 'running') {
        context.resume().catch(() => {
          enabled = false;
          stop();
        });
      }
      return true;
    } catch {
      return false;
    }
  }

  // The jingle opens both announcements: the obituary and its correction.
  function cue({kind, phase, jingle}) {
    stop();
    if (!enabled || !context) return;
    const shutter = (kind === 'pipeline' && phase === 'bypass') || ['portrait20', 'portrait3'].includes(kind);
    if (!jingle && !shutter) return;

    const output = context.createGain();
    output.gain.value = .60;
    output.connect(context.destination);
    const sources = new Set();
    active = {output, sources};
    const now = context.currentTime + .015;

    function schedule(source, start, end) {
      sources.add(source);
      source.onended = () => {
        sources.delete(source);
        source.disconnect();
        if (!sources.size && active?.output === output) stop();
      };
      source.start(start);
      source.stop(end);
    }

    function note(frequency, start, length, amplitude, destination, shape, attack = .024) {
      const oscillator = context.createOscillator();
      oscillator.type = shape;
      oscillator.frequency.value = frequency;
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(.0001, start);
      envelope.gain.exponentialRampToValueAtTime(amplitude, start + attack);
      envelope.gain.exponentialRampToValueAtTime(amplitude * .64, start + length * .72);
      envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
      oscillator.connect(envelope).connect(destination);
      schedule(oscillator, start, start + length + .004);
    }

    // Deterministic noise keeps both shutter exposures acoustically identical.
    function noise(start, length, level, destination, crackle = false) {
      const buffer = context.createBuffer(1, Math.ceil(length * context.sampleRate), context.sampleRate);
      const channel = buffer.getChannelData(0);
      let seed = 30891;
      for (let i = 0; i < channel.length; i++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const random = seed / 4294967296;
        const value = random * 2 - 1;
        const decay = crackle ? .065 + (random > .998 ? 1 : 0) : Math.exp(-7 * i / channel.length);
        channel[i] = value * decay * level;
      }
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(destination);
      schedule(source, start, start + length);
    }

    function radio(start) {
      const band = context.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = 1080;
      band.Q.value = .58;
      band.connect(output);
      const level = .80;
      const beat = .62;
      const pitch = midi => 440 * 2 ** ((midi - 69) / 12);
      const melody = [
        [0, 67, .72], [1, 70, .63], [1.75, 69, .22], [2, 67, 1.65],
        [4, 65, .72], [5, 67, .74], [6, 63, 1.65],
        [8, 65, .72], [9, 62, .72], [10, 63, 1.93],
      ];
      for (const [offset, midi, duration] of melody) {
        const t = start + offset * beat;
        note(pitch(midi), t, duration * beat, .145 * level, band, 'sawtooth');
        note(pitch(midi - 12) * 1.002, t + .012, duration * beat, .085 * level, band, 'triangle');
      }
      [51, 46, 44, 51, 46, 51].forEach((midi, i) => {
        const t = start + i * beat * 2;
        note(pitch(midi), t, beat * .70, .17 * level, band, 'triangle');
        for (const interval of [7, 12]) {
          note(pitch(midi + interval), t + beat, beat * .46, .055 * level, band, 'sawtooth');
        }
      });
      noise(start - .07, 12 * beat + .18, .073 * level, band, true);
    }

    if (shutter) {
      noise(now, .030, .38, output);
      note(370, now, .022, .13, output, 'triangle', .002);
      noise(now + .044, .052, .22, output);
    } else {
      radio(now + .085);
    }
  }

  return {toggle, get enabled() { return enabled; }, cue, stop};
}
