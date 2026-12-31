// Tactile Mechanical Immigration Desk Sound Engine (Rubber Stamp THUNK + Crisp Passport Paper Flip)
window.PP_AUDIO = (() => {
  let ctx = null;
  let enabled = true;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  // Heavy rubber-on-paper immigration stamp THUNK!
  function stampSlam() {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime;

    // Low woody desk thump
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(165, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(0.36, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.15);

    // Crisp rubber-ink slap transient (filtered noise burst)
    const len = Math.floor(c.sampleRate * 0.055);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const noise = c.createBufferSource();
    noise.buffer = buf;
    const filt = c.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.setValueAtTime(1150, t);
    filt.Q.setValueAtTime(1.1, t);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.28, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    noise.connect(filt);
    filt.connect(ng);
    ng.connect(c.destination);
    noise.start(t);
  }

  // Crisp page flip rustle
  function pageFlip() {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime;
    const len = Math.floor(c.sampleRate * 0.07);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.6;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filt = c.createBiquadFilter();
    filt.type = "highpass";
    filt.frequency.setValueAtTime(1800, t);
    const g = c.createGain();
    g.gain.setValueAtTime(0.10, t);
    src.connect(filt);
    filt.connect(g);
    g.connect(c.destination);
    src.start(t);
  }

  return {
    stampSlam,
    pageFlip,
    isEnabled: () => enabled,
    toggle: () => { enabled = !enabled; return enabled; },
  };
})();
