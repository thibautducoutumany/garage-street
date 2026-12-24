"use strict";
/* Playgama Bridge adapter. The game only talks to window.Portal. Every call fails safe: no ad or no portal, same game. */
window.Portal = (() => {
  const b = window.bridge, safe = (f, d) => { try { return f(); } catch (e) { return d; } };
  const on = () => b && safe(() => b.isInitialized, false), limit = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
  const msg = m => { if (on()) safe(() => Promise.resolve(b.platform.sendMessage(m)).catch(() => {})); };
  function ad(kind, show) {
    return new Promise(done => {
      const ev = kind + "_state_changed"; let won = false, opened = false, over = false;
      const end = v => { if (over) return; over = true; clearTimeout(timer); safe(() => b.advertisement.off(ev, h)); api.onPause(false); done(v); };
      const h = s => { if (s === "opened") { opened = true; clearTimeout(timer); api.onPause(true); } if (s === "rewarded") won = true; if (s === "closed" || s === "failed") end(won); };
      const timer = setTimeout(() => { if (!opened) end(false); }, kind === "rewarded" ? 8000 : 4000);
      if (safe(() => { b.advertisement.on(ev, h); show(); return true; }, false) !== true) end(false);
    });
  }
  /* one aggregated performance sample per ~30 s of active play */
  let fr = [], act = 0, t0 = 0;
  const q = (a, p) => a[Math.min(a.length - 1, Math.floor(a.length * p))];
  const api = {
    version: "0.1.0", lang: "en", desktop: !matchMedia("(pointer:coarse)").matches, onPause() {}, onAudio() {},
    async init() {
      if (!b) return;
      safe(() => { b.gameVersion = api.version; });
      await limit(Promise.resolve(safe(() => b.initialize())).catch(() => {}), 12000);
      if (!on()) return;
      api.lang = safe(() => b.platform.language, "en") || "en";
      const d = safe(() => b.device.type, ""); if (d) api.desktop = d === "desktop";
      safe(() => b.platform.on("pause_state_changed", p => api.onPause(p)));
      safe(() => b.platform.on("audio_state_changed", a => api.onAudio(a)));
    },
    progress(p) { if (on()) safe(() => b.setGameLoadingProgress(p)); },
    async load() { if (!on()) return null; return limit(Promise.resolve(safe(() => b.storage.get("garagestreet"))).catch(() => null), 4000); },
    save(v) { if (on()) safe(() => Promise.resolve(b.storage.set("garagestreet", v)).catch(() => {})); },
    audio: () => on() ? safe(() => b.platform.isAudioEnabled, true) !== false : true,
    ready: () => msg("game_ready"), start: () => msg("gameplay_started"), stop: () => msg("gameplay_stopped"),
    event(n, d) { if (on()) safe(() => b.analytics.send(n, d)); },
    frame(ms) {
      if (!fr.length) t0 = performance.now();
      fr.push(ms); act += ms; if (act < 30000) return;
      const s = fr.slice().sort((x, y) => x - y), n = fr.length, o = v => fr.filter(x => x > v).length, r = v => Math.round(v * 10) / 10;
      api.event("performance_sample", { target_fps: 60, window_ms: Math.round(performance.now() - t0), active_ms: Math.round(act), frame_count: n, fps_avg: r(n * 1000 / act), fps_p10: r(1000 / q(s, .9)), frame_time_p50_ms: r(q(s, .5)), frame_time_p95_ms: r(q(s, .95)), frame_time_p99_ms: r(q(s, .99)), frame_time_max_ms: r(s[n - 1]), frames_over_50ms: o(50), frames_over_100ms: o(100), frames_over_250ms: o(250), frames_over_500ms: o(500), frames_over_1000ms: o(1000), game_version: api.version });
      fr = []; act = 0;
    },
    interstitial: () => on() && safe(() => b.advertisement.isInterstitialSupported, false) ? ad("interstitial", () => b.advertisement.showInterstitial("level_up")) : Promise.resolve(false),
    rewardedAvailable: () => on() && safe(() => b.advertisement.isRewardedSupported, false),
    rewarded: () => api.rewardedAvailable() ? ad("rewarded", () => b.advertisement.showRewarded("bonus")) : Promise.resolve(false)
  };
  return api;
})();
