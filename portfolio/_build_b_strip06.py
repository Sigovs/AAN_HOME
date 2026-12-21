# ---------- 06 rebuilt (Alex, 2026-12-20: "06 slaboje, ochen'. peredelaj sovsem"): no device desk. P6 from Alex's SENVA reference:
# bare phone screens in one horizontal strip, the one in the centre largest, the others smaller as they move away; the vertical
# scroll runs the strip sideways and each page holds a moment in the centre; only that one plays, from its start ----------
a = s.index('  <section class="ch ch--devs"'); b = s.index('</section>', a) + len('</section>')
M6 = 'media/case/prestige-marine/'
PH = [("dev-phone-home", "Home", "The home page on a phone: a tap on each boat in turn"),
      ("dev-phone-brand", "Midnight Express", "The Midnight Express brand page on a phone, its own film first"),
      ("dev-phone-inv", "Inventory", "The inventory on a phone: the search, then every boat in stock"),
      ("dev-phone-boat", "VanDutch 56", "The VanDutch 56 page on a phone, her own film first")]
items = "\n".join(
  '        <button class="sp" type="button" data-i="%d" aria-label="%s"><span class="sp-scr"><video data-src="%s%s.mp4" poster="%s%s.webp" muted loop playsinline preload="none" width="480" height="1040" aria-hidden="true"></video></span><span class="sp-lab">%s</span></button>'
  % (i, al, M6, f, M6, f, lab) for i, (f, lab, al) in enumerate(PH))
STRIP = '''  <section class="ch ch--devs ch--strip" style="--len:240vh" aria-labelledby="ch6">
    <div class="ch-stage">
      <div class="ch-txt">
        <span class="chip" style="justify-self:start">06 &#183; Phone</span>
        <h2 class="big" id="ch6">On a phone.</h2>
        <div class="ch-cap"><p class="on">The home, a brand, the inventory and a boat, each recorded on a phone.</p></div>
      </div>
      <div class="sp-track" role="group" aria-label="Four pages of the site on a phone">
''' + items + '''
      </div>
    </div>
  </section>'''
s = s[:a] + STRIP + s[b:]

STRIP_CSS = """
/* ===== 06, the phone strip ===== */
.ch--devs.ch--strip .ch-txt { position: relative; z-index: 2; }
.sp-track { position: relative; --lab: 46px; }
.sp { position: absolute; left: 0; bottom: var(--lab); padding: 0; margin: 0; border: 0; background: none; color: #fff; cursor: pointer;
  transform-origin: 50% 100%; will-change: transform, opacity; -webkit-tap-highlight-color: transparent; }
.sp-scr { position: absolute; inset: 0; border-radius: 9% / 4.2%; overflow: hidden; background: #0c3a4c;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28), 0 40px 70px -34px rgba(0, 20, 34, .75); }
.sp-scr video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; border-radius: inherit; }
.sp-scr::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .22); pointer-events: none; }
.sp-lab { position: absolute; left: 50%; top: calc(100% + 18px); transform: translateX(-50%); white-space: nowrap;
  font: 600 14px/1.25 var(--sans); letter-spacing: .14em; text-transform: uppercase; opacity: 0; transition: opacity .45s var(--ease); }
.sp.on .sp-lab { opacity: 1; }
.sp:focus-visible { outline: none; }
.sp:focus-visible .sp-scr { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28), 0 0 0 3px #fff; }
@media (min-width: 1024px) {
  .ch--devs.ch--strip .ch-stage { grid-template-columns: var(--colw) minmax(0, 1fr); }
  .ch--strip .ch-txt { order: -1; }
  /* the strip stands on the frames' top and foot lines inside the work's column, and fades out at both of its sides (before the
     words on the left, before the rail on the right) */
  .sp-track { grid-column: 2; align-self: start; height: calc(var(--fwork) / 1.6 + var(--lab)); margin-bottom: calc(-1 * var(--lab));
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 64px, #000 calc(100% - 64px), transparent);
            mask-image: linear-gradient(to right, transparent 0, #000 64px, #000 calc(100% - 64px), transparent); }
}
@media (max-width: 1023px) {
  .ch--strip .ch-txt { order: -1; }
  .ch--strip .ch-cap { min-height: 0; }
  .sp-track { height: calc(min(100svh - var(--top) - 250px, 600px) + var(--lab)); margin-inline: calc(-1 * var(--gut)); }
}
html.rm .ch--strip .ch-stage { min-height: 100svh; box-sizing: border-box; }
"""
k = s.index("/* ===== variant B ===== */")
s = s[:k] + STRIP_CSS + s[k:]

STRIP_JS = r"""
  /* ---------- 06, the phone strip: the scroll runs it sideways; each page holds in the centre; only the centre one plays ---------- */
  (function () {
    var S = document.querySelector('.ch--strip'); if (!S) return;
    var track = S.querySelector('.sp-track'), its = [].slice.call(S.querySelectorAll('.sp')), vids = its.map(function (b) { return b.querySelector('video'); }), N = its.length;
    var txt = [S.querySelector('.ch-txt > .chip'), S.querySelector('.ch-txt .big'), S.querySelector('.ch-cap')];
    var H = 0, W = 0, cx = 0, act = -1, f = 0, mobile = false;
    var sm = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
    var ez = function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
    function size() {
      mobile = innerWidth < 1024; var lab = parseFloat(getComputedStyle(track).getPropertyValue('--lab')) || 46;
      H = track.clientHeight - lab; W = H * 480 / 1040; cx = mobile ? track.clientWidth / 2 : H * 1.6 / 2;
      its.forEach(function (b) { b.style.width = W.toFixed(1) + 'px'; b.style.height = H.toFixed(1) + 'px'; b.style.left = (cx - W / 2).toFixed(1) + 'px'; });
    }
    function setAct(k) {
      if (k === act) return; act = k;
      vids.forEach(function (v, i) {
        if (i === k) { if (!v.getAttribute('src')) v.src = v.dataset.src; try { v.currentTime = 0; } catch (e) {} v.play().catch(function () {}); } else v.pause();
      });
      its.forEach(function (b, i) { b.classList.toggle('on', i === k); b.setAttribute('aria-current', i === k ? 'true' : 'false'); });
    }
    // the place of a screen d steps from the centre: each step is the width of the screens between, a little air, all shrinking with distance
    var X = function (d) { var a = Math.abs(d), m = Math.min(a, 2), x = m - 0.145 * m * m + 0.14 * m + (a - m) * 0.56; return (d < 0 ? -x : x) * W; };
    var Sc = function (d) { return Math.max(0.42, 1 - 0.29 * Math.abs(d)); };
    function lay(f, enter, leave) {
      its.forEach(function (b, i) {
        var d = i - f, s = Sc(d), x = X(d) + (1 - enter) * innerWidth * (0.55 + i * 0.16), y = -leave * innerHeight * (0.12 + 0.04 * Math.abs(d));
        b.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(4) + ')';
        b.style.opacity = (clamp(1 - 0.32 * Math.abs(d), 0, 1) * clamp(enter * 1.6, 0, 1)).toFixed(3);
        b.style.zIndex = String(10 - Math.round(Math.abs(d) * 2));
        b.tabIndex = Math.abs(d) < 2.5 ? 0 : -1;
      });
    }
    size(); addEventListener('resize', size);
    function stopY(i) { var top = S.getBoundingClientRect().top + scrollY, span = S.offsetHeight - innerHeight; return top + span * (0.1 + 0.8 * i / (N - 1)); }
    its.forEach(function (b, i) { b.addEventListener('click', function () {
      if (RM) { f = i; lay(f, 1, 0); setAct(i); return; }
      if (i === act) { var v = vids[i]; if (v.paused) v.play().catch(function () {}); else v.pause(); return; }
      if (window.__lenis) window.__lenis.scrollTo(stopY(i), { duration: 1.2 }); else window.scrollTo({ top: stopY(i), behavior: 'smooth' });
    }); });
    if (RM) { lay(0, 1, 0); its.forEach(function (b) { b.classList.remove('on'); }); return; }   // still: four posters in a row, a click plays one
    (function tick() {
      var r = S.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) { if (act !== -1) { vids.forEach(function (v) { v.pause(); }); act = -1; its.forEach(function (b) { b.classList.remove('on'); }); } }
      else {
        var span = Math.max(1, r.height - vh), p = clamp(-r.top / span, 0, 1);
        // a short lead-in and lead-out, and between them each page holds in the centre before the next one slides over
        var g = clamp((p - 0.1) / 0.8, 0, 1) * (N - 1), k0 = Math.min(N - 2, Math.floor(g)), t = g - k0;
        f = k0 + sm((t - 0.3) / 0.4);
        var enter = ez(clamp((vh - r.top) / (vh * 0.85), 0, 1)), leave = ez(clamp((vh - r.bottom) / vh, 0, 1));
        lay(f, enter, leave);
        setAct(enter > 0.6 ? Math.round(f) : -1);
        if (act === -1) its.forEach(function (b) { b.classList.remove('on'); });
        var side = mobile ? 0 : -1;
        txt.forEach(function (el, j) { if (!el) return; var a = ez((enter - 0.25 - j * 0.1) / 0.45);
          el.style.transform = 'translate3d(' + ((1 - a) * side * 110).toFixed(1) + 'px,' + ((1 - a) * 24 - leave * vh * (0.1 + j * 0.08)).toFixed(1) + 'px,0)';
          el.style.opacity = (a * clamp(1 - leave * (1.2 + j * 0.3), 0, 1)).toFixed(3); });
      }
      requestAnimationFrame(tick);
    })();
  })();
"""
k = s.index("  /* ---------- the chapter rail ---------- */")
s = s[:k] + STRIP_JS + "\n" + s[k:]

s = s.replace("var boxes = [c.frame || c.el.querySelector('.ch-film')];\n      boxes.forEach(",
              "var boxes = [c.frame || c.el.querySelector('.ch-film') || c.el.querySelector('.sp.on')].filter(Boolean);\n      boxes.forEach(", 1)
assert "querySelector('.sp.on')].filter(Boolean)" in s
