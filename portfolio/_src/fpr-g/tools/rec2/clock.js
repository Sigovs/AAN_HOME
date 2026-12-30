/* Page clock for frame-stepped recording. Injected before any page script.
   Auto mode: a real rAF loop drives the virtual clock. window.__manual() freezes it; then each
   window.__step(dt) advances timers, rAF callbacks, WAAPI/CSS animations and playing videos by dt ms. */
(() => {
  const RP = performance.now.bind(performance), RD = Date.now;
  const rRAF = window.requestAnimationFrame.bind(window), rST = window.setTimeout.bind(window);
  let manual = false, T = RP(); const D0 = RD() - T;
  let rq = new Map(), rid = 1; const timers = new Map(); let tid = 1;
  performance.now = () => T; Date.now = () => Math.round(D0 + T);
  window.requestAnimationFrame = cb => { const id = rid++; rq.set(id, cb); return id; };
  window.cancelAnimationFrame = id => { rq.delete(id); };
  window.setTimeout = (cb, ms, ...a) => { const id = tid++; if (typeof cb === 'function') timers.set(id, { cb, a, due: T + Math.max(0, +ms || 0), iv: 0 }); return id; };
  window.setInterval = (cb, ms, ...a) => { const id = tid++; const iv = Math.max(4, +ms || 0); timers.set(id, { cb, a, due: T + iv, iv }); return id; };
  window.clearTimeout = window.clearInterval = id => { timers.delete(id); };
  const runTimers = () => {
    for (let n = 0; n < 2000; n++) {
      let best = null, bid = 0;
      for (const [id, t] of timers) if (t.due <= T && (!best || t.due < best.due)) { best = t; bid = id; }
      if (!best) break;
      if (best.iv) best.due += best.iv; else timers.delete(bid);
      try { best.cb(...best.a); } catch (e) { console.error(e); }
    }
  };
  const runRaf = () => { const q = rq; rq = new Map(); for (const cb of q.values()) { try { cb(T); } catch (e) { console.error(e); } } };
  const tick = () => { if (manual) return; const now = RP(); const dt = now - T; if (dt > 0) { T = now; runTimers(); runRaf(); } rRAF(tick); };
  rRAF(tick);
  /* media */
  const MP = HTMLMediaElement.prototype, oPlay = MP.play, oPause = MP.pause;
  const pd = Object.getOwnPropertyDescriptor(MP, 'paused');
  Object.defineProperty(MP, 'paused', { configurable: true, get() { return manual ? !this.__vp : pd.get.call(this); } });
  const fire = (el, ty) => window.setTimeout(() => el.dispatchEvent(new Event(ty)), 0);
  MP.play = function () { if (!manual) return oPlay.call(this); if (!this.__vp) { this.__vp = true; this.__pf = false; fire(this, 'play'); } oPause.call(this); return Promise.resolve(); };
  MP.pause = function () { if (manual) { if (this.__vp) { this.__vp = false; fire(this, 'pause'); } } return oPause.call(this); };
  const grab = () => document.querySelectorAll('video').forEach(v => { if (!pd.get.call(v)) { v.__vp = true; v.__pf = true; oPause.call(v); } });
  const stepVideos = async dt => {
    grab();
    const ps = [];
    document.querySelectorAll('video').forEach(v => {
      if (!v.__vp) return;
      if (v.readyState >= 2 && !v.__pf) { v.__pf = true; v.dispatchEvent(new Event('playing')); }
      if (v.readyState < 1 || !isFinite(v.duration)) return;
      let t = v.currentTime + dt / 1000;
      if (t >= v.duration - 0.001) { if (v.loop) t = t % v.duration; else { t = v.duration; v.__vp = false; fire(v, 'ended'); } }
      ps.push(new Promise(res => { rST(res, 2500); v.addEventListener('seeked', () => res(), { once: true }); v.currentTime = t; }));
    });
    await Promise.all(ps);
    if (ps.length) await new Promise(r => rRAF(() => rRAF(r)));
  };
  const stepAnims = dt => {
    for (const a of document.getAnimations()) {
      if (!a.__mine && a.playState === 'running') { a.__mine = true; a.pause(); }
      if (!a.__mine || a.playState === 'finished' || a.playState === 'idle') continue;
      const ct = (a.currentTime || 0) + dt * (a.playbackRate || 1);
      const end = a.effect ? a.effect.getComputedTiming().endTime : Infinity;
      if (isFinite(end) && ct >= end) { try { a.finish(); } catch (e) { a.currentTime = end; } } else a.currentTime = ct;
    }
  };
  window.__manual = () => { manual = true; grab(); for (const a of document.getAnimations()) if (a.playState === 'running') { a.__mine = true; a.pause(); } };
  window.__step = async dt => { T += dt; runTimers(); stepAnims(dt); runRaf(); stepAnims(0); await stepVideos(dt); stepAnims(0); };
  window.__now = () => T;
})();
/* Smooth scrolls on the page clock (FPR G recordings, 2026-12-30): a native behavior:'smooth' scroll runs on the real clock
   and jumps in a frame-stepped recording. Every smooth scrollTo / scrollBy / scrollIntoView is animated here instead, on the
   virtual rAF, 0.7-1.4 s by distance, ease in-out; scroll-snap is switched off so nothing snaps after it. */
(() => {
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const anim = (el, x1, y1) => {
    const win = el === window, g = () => win ? [scrollX, scrollY] : [el.scrollLeft, el.scrollTop];
    const [x0, y0] = g(), d = Math.hypot(x1 - x0, y1 - y0); if (d < 1) return;
    const D = window.__SD || Math.min(1400, Math.max(700, 700 + d * .35)), t0 = performance.now(); el.__sa = (el.__sa || 0) + 1; const id = el.__sa;
    const f = () => { if (el.__sa !== id) return; const k = Math.min(1, (performance.now() - t0) / D), e = ease(k), x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e;
      if (win) oW.call(window, x, y); else { el.scrollLeft = x; el.scrollTop = y; } if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  const EP = Element.prototype, oE = EP.scrollTo, oEB = EP.scrollBy, oW = window.scrollTo.bind(window), oSIV = EP.scrollIntoView;
  const tgt = (el, a, rel) => { let o = a[0]; if (typeof o !== 'object' || !o) return null; if (o.behavior !== 'smooth') return null;
    const win = el === window, cx = win ? scrollX : el.scrollLeft, cy = win ? scrollY : el.scrollTop;
    let x = o.left != null ? o.left : (rel ? 0 : cx), y = o.top != null ? o.top : (rel ? 0 : cy); if (rel) { x += cx; y += cy; }
    if (!win) { x = Math.max(0, Math.min(x, el.scrollWidth - el.clientWidth)); y = Math.max(0, Math.min(y, el.scrollHeight - el.clientHeight)); }
    else { y = Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight)); }
    return [x, y]; };
  EP.scrollTo = function (...a) { const t = tgt(this, a); if (t) return anim(this, t[0], t[1]); return oE.apply(this, a); };
  EP.scrollBy = function (...a) { const t = tgt(this, a, 1); if (t) return anim(this, t[0], t[1]); return oEB.apply(this, a); };
  window.scrollTo = function (...a) { const t = tgt(window, a); if (t) return anim(window, t[0], t[1]); return oW(...a); };
  EP.scrollIntoView = function (o) { if (o && typeof o === 'object' && o.behavior === 'smooth') { const r = this.getBoundingClientRect(); return anim(window, scrollX, scrollY + r.top); } return oSIV.call(this, o); };
  document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '*,html{scroll-snap-type:none!important;scroll-behavior:auto!important}*:focus,*:focus-visible{outline:none!important}'; document.head.appendChild(s); });
})();
