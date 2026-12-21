# Builds prestige-marine-b.html (variant B) from prestige-marine.html. Run: python portfolio/_build_b.py
import re, sys, io, os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "prestige-marine.html")
DST = os.path.join(HERE, "prestige-marine-b.html")
s = io.open(SRC, encoding="utf-8").read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit("expected %d got %d for: %r" % (count, n, old[:90]))
    s = s.replace(old, new)

# ---------- head ----------
rep("<title>Prestige Marine, case study | All Auto Network</title>", "<title>Prestige Marine, case study (B) | All Auto Network</title>")
rep("<!-- CASE PAGE, Prestige Marine, take 2", "<!-- VARIANT B (2026-12-20): the review's seven changes plus no pills, for Alex to compare with prestige-marine.html:\n     buyer's order (stock, inventory, search, the boat page with Inquire), zoom only on the hero and the boat page, larger work,\n     phone recordings on a phone, the hero phone on the hull, two captions shown together, Pantone in the close beside the palette.\n     CASE PAGE, Prestige Marine, take 2")

# ---------- geometry: a narrower words column, larger work ----------
rep("clamp(300px, 26vw, 375px)", "var(--colw)", s.count("clamp(300px, 26vw, 375px)"))
rep("clamp(48px, 6vw, 100px)", "var(--cgap)", s.count("clamp(48px, 6vw, 100px)"))
rep(":root { --wrapw: min(100vw - 2 * var(--side, 48px), 1210px); --line-top: calc(var(--top) + 6vh); }",
    ":root { --wrapw: min(100vw - 2 * var(--side, 48px), 1210px); --line-top: calc(var(--top) + 6vh);\n"
    "    /* B: the words take a narrower column and the rail moves out into the margin, so the work grows (877 px at 1440, 1034 at 1920) */\n"
    "    --colw: clamp(260px, 19.5vw, 300px); --cgap: clamp(40px, 3.6vw, 56px); --rg: 72px;\n"
    "    --fwork: min(calc(var(--wrapw) - var(--rg) - var(--colw) - var(--cgap)), calc((100svh - 2 * var(--top)) * 1.6)); }\n"
    "  @media (min-width: 1280px) { :root { --rg: 0px; } }")
rep(".ch-stage { width: var(--wrapw); margin-inline: auto; padding: var(--top) 72px var(--top) 0;",
    ".ch-stage { width: 100%; margin-inline: 0; padding: var(--top) calc((100% - var(--wrapw)) / 2 + var(--rg)) var(--top) calc((100% - var(--wrapw)) / 2);")
rep(".ch-film, .ch--flip .ch-film { justify-self: stretch; width: 100%; }",
    ".ch-film, .ch--flip .ch-film { justify-self: start; width: var(--fwork); }\n  .ch--rev .ch-film { justify-self: end; }")
rep(".ch-txt > .big { font-size: clamp(40px, 3.6vw, 60px); }\n  .ch-txt .pm-name { font-size: clamp(52px, 4.8vw, 84px); }",
    ".ch-txt > .big { font-size: clamp(36px, 3.2vw, 54px); }\n  .ch-txt .pm-name { font-size: clamp(48px, 4.4vw, 76px); }")
rep("calc((var(--wrapw) - 72px - var(--colw) - var(--cgap)) / 1.6 * var(--ar))", "calc(var(--fwork) / 1.6 * var(--ar))")
rep(".pm-close { box-sizing: border-box; padding-right: 72px; }", ".pm-close { box-sizing: border-box; padding-right: var(--rg); }")
rep("--fw7: calc(var(--wrapw) - 72px - var(--colw) - var(--cgap));", "--fw7: var(--fwork);")
rep(".pm-rail { position: fixed; z-index: 4; top: 50%; right: calc((100vw - var(--wrapw)) / 2);",
    ".pm-rail { position: fixed; z-index: 4; top: 50%; right: calc((100vw - var(--wrapw)) / 2 + var(--rg) - 72px + 14px);")
rep(".pm-type .big { font-size: clamp(40px, 3.6vw, 60px); }", ".pm-type .big { font-size: clamp(36px, 3.2vw, 54px); }")

# ---------- the hero phone on the hull, lower right ----------
rep(".ch-ph { display: block; position: absolute; z-index: 3; pointer-events: none; width: 26cqw; left: -7cqw;\n"
    "    bottom: calc(-1 * min(26cqw * 856 / 402 * .45, (100svh - 62.5cqw) / 2 - 28px));",
    ".ch-ph { display: block; position: absolute; z-index: 3; pointer-events: none; width: 16cqw; right: 37cqw;\n"
    "    bottom: calc(-1 * min(17.2cqw, (100svh - 62.5cqw) / 2 - 20px));")

# ---------- no pills + two captions shown together, the current one lit; Pantone in the close ----------
B_CSS = """
/* ===== variant B ===== */
/* no pills (the art director): every label is plain small type, tracked capitals, on the water */
.chip { display: inline-block; padding: 0; background: none; border: 0; border-radius: 0; -webkit-backdrop-filter: none; backdrop-filter: none;
  font: 600 14px/1.25 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: inherit; }
.pm-close .chip, .coty-txt .chip { color: inherit; }
html[data-sea] .pm .chip { color: #fff; }
html[data-sea] .pm .pm-pal .chip { color: var(--on, #fff); }
.pm-faces figcaption .chip { letter-spacing: .1em; }
/* captions: at most two to a chapter, both on screen, the one that matches the film lit */
.ch-cap, html.rm .ch-cap { min-height: 0 !important; display: grid; gap: 14px; align-content: end; }
.ch-cap p, .ch-cap p.on, html.rm .ch-cap p { position: static; transform: none; opacity: .42; transition: opacity .6s var(--ease); transition-delay: 0s; }
.ch-cap p.on, html.rm .ch-cap p { opacity: 1; }
/* Pantone in the close: the year's colour lands on the site's palette */
.pm-coty2 { display: grid; gap: 28px; margin-top: 56px; color: #fff; }
.coty-txt { display: grid; gap: 18px; justify-items: start; align-content: start; }
.coty-txt .big { color: #fff; text-shadow: none; font-size: clamp(36px, 3.2vw, 54px); }
.coty-line { margin: 0; font: 500 18px/1.5 var(--sans); max-width: 34ch; }
.coty-pond { position: relative; min-height: 240px; }
.coty-card { position: absolute; left: 50%; top: 0; margin-left: -75px; width: 150px; background: #fff; color: #111; border-radius: 4px; padding: 10px 10px 18px; box-sizing: border-box;
  display: grid; gap: 2px; font: 400 15px/1.25 var(--sans); box-shadow: 0 30px 60px -24px rgba(0, 20, 32, .55); will-change: transform; transform-origin: 50% 60%; z-index: 2; }
.coty-chip { display: block; aspect-ratio: 1 / 1.05; background: #85ced1; border-radius: 2px; margin-bottom: 12px; }
.coty-card b { font: 800 16px/1 var(--sans); letter-spacing: .02em; margin-bottom: 4px; }
@media (min-width: 1024px) {
  .pm-coty2 { grid-template-columns: var(--colw) minmax(0, 1fr); column-gap: var(--cgap); margin-top: 72px; }
  /* the card falls in just under the palette's foot, below its first band */
  .coty-pond { min-height: calc(clamp(170px, 14vw, 220px) * 1.05 + 96px); }
  .coty-card { left: 4%; margin-left: 0; top: 0; width: clamp(170px, 14vw, 220px); }
}
html.rm .coty-card { transform: rotate(6deg); }
@media (max-width: 1023px) { .ch-cap p { font-size: 16px; } }
"""
rep("\n</style>", B_CSS + "</style>")

# drop the old Pantone scene's styles
s = re.sub(r"/\* ---------- Pantone Color of the Year 2027: a Pantone chip falls.*?html\.rm \.coty-card \{ transform: rotate\(6deg\); \}\n", "", s, count=1, flags=re.S)
rep(".ch-stage, .coty-stage { --hl:", ".ch-stage { --hl:")
rep("html.rm .ch-stage, html.rm .coty-stage { -webkit-mask-image: none; mask-image: none; }", "html.rm .ch-stage { -webkit-mask-image: none; mask-image: none; }")

# ---------- markup: the order of a buyer ----------
def cut(start, end):
    global s
    i = s.index(start); j = s.index(end, i) + len(end)
    block = s[i:j]; s = s[:i] + s[j:]
    return block

coty = cut('  <section class="pm-coty" aria-labelledby="pm-coty">', '</section>\n')
stock = cut('  <section class="ch ch--rev ch--zoom" style="--len:150vh; --ar:1.6" aria-labelledby="ch-stock">', '</section>\n')
search = cut('  <section class="ch ch--zoom" style="--len:150vh; --ar:1.6" aria-labelledby="ch-search">', '</section>\n')
vdp = cut('  <section class="ch ch--rev ch--zoom ch--cover" style="--len:150vh; --ar:1.6" aria-labelledby="ch-vdp">', '</section>\n')
inq = cut('  <section class="ch ch--flip ch--zoom" style="--len:150vh; --ar:1.6" aria-labelledby="ch4">', '</section>\n')
devs = cut('  <section class="ch ch--devs"', '</section>\n')
pages = cut('  <section class="ch ch--rev" style="--len:0vh; --ar:1.6" aria-labelledby="ch3">', '  </script>\n')

PH = 'media/case/prestige-marine/'
STOCK = '''  <section class="ch ch--rev" style="--len:50vh; --ar:1.6" aria-labelledby="ch-stock">
    <div class="ch-stage">
      <div class="ch-film">
        <div class="ch-frame"><video data-src="''' + PH + '''rec-stock.mp4" poster="''' + PH + '''rec-stock.webp" muted loop playsinline preload="none" width="1440" height="900" aria-label="The In stock now row on the home page, recorded from the site: the pointer rests on each boat and walks the row"></video></div>
      </div>
      <div class="ch-txt">
        <span class="chip" style="justify-self:start">02 · In stock now</span>
        <h2 class="big" id="ch-stock">In stock now.</h2>
        <div class="ch-cap">
          <p data-t="0">Every boat in stock in one row: the price, the hours, the power, length and beam.</p>
          <p data-t=".3">Point at a boat and she turns: the photo from above gives way to her side view.</p>
        </div>
      </div>
    </div>
  </section>
'''
INV = '''  <section class="ch" id="ch-inv" style="--len:50vh; --ar:1.6" aria-labelledby="ch-inv-t">
    <div class="ch-stage">
      <div class="ch-film">
        <div class="ch-frame"><video data-src="''' + PH + '''rec-inventory-tall.mp4" poster="''' + PH + '''rec-inventory-tall.webp" muted loop playsinline preload="none" width="1080" height="2024"
          data-ph="''' + PH + '''dev-phone-inv.mp4" data-ph-poster="''' + PH + '''dev-phone-inv.webp" data-ph-label="The inventory on a phone: the search, then every boat in stock"
          aria-label="The Inventory page as one tall strip, recorded from the site: the film band, the search, the nine boats in stock, the boats sold, the form and the surf footer"></video></div>
      </div>
      <div class="ch-txt">
        <span class="chip" style="justify-self:start">03 · Inventory</span>
        <h2 class="big" id="ch-inv-t">Nine boats, one page.</h2>
        <div class="ch-cap">
          <p data-t="0">The film is a band half the screen high, the filters under it, and the boats right after.</p>
          <p data-t=".3">Nine boats in stock, each with her price, hours, power and length.</p>
        </div>
      </div>
    </div>
  </section>
  <script>
  /* on a desktop screen the Inventory is one tall strip carried up by the scroll; below 1024 every chapter that has a phone
     recording shows it, in a phone, instead of a desktop recording shrunk to the width of a phone */
  (function () {
    if (innerWidth >= 1024) { document.documentElement.classList.add('ch7-tall'); document.getElementById('ch-inv').classList.add('ch--tall'); return; }
    [].slice.call(document.querySelectorAll('.ch video[data-ph]')).forEach(function (v) {
      var s = v.closest('.ch'); s.classList.add('ch--phone'); s.style.setProperty('--ar', '0.4615');
      v.dataset.src = v.dataset.ph; v.poster = v.dataset.phPoster; v.width = 480; v.height = 1040; v.loop = true;
      delete v.dataset.src2; v.setAttribute('aria-label', v.dataset.phLabel);
    });
  })();
  </script>
'''
SEARCH = '''  <section class="ch ch--rev" style="--len:50vh; --ar:1.6" aria-labelledby="ch-search">
    <div class="ch-stage">
      <div class="ch-film">
        <div class="ch-frame"><video data-src="''' + PH + '''rec-search.mp4" poster="''' + PH + '''rec-search.webp" muted loop playsinline preload="none" width="1440" height="900" aria-label="The inventory search, recorded from the site: VanDutch picked, the length pulled up until only the VanDutch 56 is left, then her page opens"></video></div>
      </div>
      <div class="ch-txt">
        <span class="chip" style="justify-self:start">04 · Search</span>
        <h2 class="big" id="ch-search">Nine boats to one.</h2>
        <div class="ch-cap">
          <p data-t="0">Pick VanDutch from the site&#8217;s own list and nine boats close to four.</p>
          <p data-t=".42">Pull the shortest length up to 53 ft and one is left: the VanDutch 56.</p>
        </div>
      </div>
    </div>
  </section>
'''
VDP = '''  <section class="ch ch--zoom ch--cover" style="--len:150vh; --ar:1.6" aria-labelledby="ch-vdp">
    <div class="ch-stage">
      <div class="ch-film">
        <div class="ch-frame"><video data-src="''' + PH + '''rec-vdp.mp4" data-src2="''' + PH + '''scrub-inquire.mp4" poster="''' + PH + '''rec-vdp.webp" muted playsinline preload="none" width="1440" height="900"
          data-ph="''' + PH + '''dev-phone-boat.mp4" data-ph-poster="''' + PH + '''dev-phone-boat.webp" data-ph-label="The VanDutch 56 page on a phone, her own film first"
          aria-label="The VanDutch 56 boat page, recorded from the site from top to footer, then Inquire: the panel slides in with the boat already chosen"></video></div>
      </div>
      <div class="ch-txt">
        <span class="chip" style="justify-self:start">05 · Boat page</span>
        <h2 class="big" id="ch-vdp">The VanDutch 56.</h2>
        <div class="ch-cap">
          <p data-t="0">The boat first, in her own film: her name, price on request, Inquire and the phone.</p>
          <p data-t=".75">Inquire slides a panel in from the right, half the screen, and the boat is already chosen.</p>
        </div>
      </div>
    </div>
  </section>
'''
# the hero films for a phone; two hero captions
rep('<video class="ch-loop" data-src="media/case/prestige-marine/hero-loop.mp4" poster="media/case/prestige-marine/hero-loop.webp"',
    '<video class="ch-loop" data-src="media/case/prestige-marine/hero-loop.mp4" poster="media/case/prestige-marine/hero-loop.webp" data-ph="media/case/prestige-marine/dev-phone-home.mp4" data-ph-poster="media/case/prestige-marine/dev-phone-home.webp" data-ph-label="The home page on a phone: a tap on each boat in turn"')
rep('''          <p data-t=".5">Each boat brings her own line. "Miami-built, family-owned." "Essential lines, refined power."</p>
          <p data-t=".75">The pointer rings the water, and now and then a school of fish passes under the surface.</p>
''', '')
rep('<p data-t=".25">Pick your wake:', '<p data-t=".5">Pick your wake:')

i = s.index('  <section class="pm-brands"'); j = s.index('</section>\n', i) + len('</section>\n')
k = INV.index("  <script>"); SWAP = INV[k:]; INV = INV[:k]
s = s[:j] + "\n" + STOCK + "\n" + INV + "\n" + SEARCH + "\n" + VDP + SWAP + "\n" + devs + "\n" + s[j:]

# Pantone in the close, beside the palette
COTY = '''    <div class="pm-coty2">
      <div class="coty-txt">
        <span class="chip">Pantone Color of the Year 2027</span>
        <h3 class="big" id="pm-coty">Aqua Splash.</h3>
        <p class="coty-line">PANTONE 14-4812, a refreshing blue-green hue, announced on December 1, 2026.</p>
      </div>
      <div class="coty-pond">
        <div class="coty-card" aria-hidden="true">
          <i class="coty-chip"></i>
          <b>PANTONE&#174;</b>
          <span>14-4812</span>
          <span>Aqua Splash</span>
        </div>
      </div>
    </div>
'''
rep('    </div>\n    <dl class="pm-spec">', '    </div>\n' + COTY + '    <dl class="pm-spec">')

# ---------- script ----------
# the playlist: the boat page, then Inquire, then again; its caption follows the clip
rep("""    c.tcaps = [].slice.call(c.el.querySelectorAll('.ch-cap p[data-t]')); c.last = -1;""",
    """    c.tcaps = [].slice.call(c.el.querySelectorAll('.ch-cap p[data-t]')); c.last = -1; c.part = 0; c.v.__pl = c;
    if (c.v.dataset.src2) { c.list = [c.v.dataset.src, c.v.dataset.src2]; c.v.loop = false;
      c.v.addEventListener('ended', function () { c.part = (c.part + 1) % 2; c.v.src = c.list[c.part]; c.v.play().catch(function () {}); }); }""")
rep("""      if (d) c.tcaps.forEach(function (p, i) { if (c.v.currentTime / d >= parseFloat(p.dataset.t)) k = i; });""",
    """      if (c.list) k = c.part;
      else if (d) c.tcaps.forEach(function (p, i) { if (c.v.currentTime / d >= parseFloat(p.dataset.t)) k = i; });""")
rep("""      if (e.isIntersecting) { if (!c.v.getAttribute('src')) c.v.src = c.v.dataset.src; c.v.play().catch(function () {}); } else c.v.pause();""",
    """      if (e.isIntersecting) { if (!c.v.getAttribute('src')) c.v.src = c.list ? c.list[c.part] : c.v.dataset.src; c.v.play().catch(function () {}); } else c.v.pause();""")
# reduced motion: a playlist chapter starts with its first clip
rep("""    var flip = function () { if (!c.v.src) c.v.src = c.v.dataset.src; if (c.v.paused)""",
    """    var flip = function () { if (!c.v.getAttribute('src')) c.v.src = c.v.dataset.src; if (c.v.paused)""")
# captions keep their own height now
rep("  capFit(); addEventListener('resize', capFit); if (document.fonts) document.fonts.ready.then(capFit);\n", "")
# the hero phone comes in from the right, under the hull, and leaves straight up
rep("""c.ph.style.transform = 'translate3d(' + (-(1 - pa) * 70 - xo * 40).toFixed(1) + 'px,' + ((1 - pa) * vh * 0.75 - xo * vh * 0.5).toFixed(1) + 'px,0) rotate(' + (-(1 - pa) * 10 - xo * 7).toFixed(2) + 'deg)';""",
    """c.ph.style.transform = 'translate3d(' + ((1 - pa) * 70).toFixed(1) + 'px,' + ((1 - pa) * vh * 0.75 - xo * vh * 0.5).toFixed(1) + 'px,0) rotate(' + ((1 - pa) * 10).toFixed(2) + 'deg)';""")

# chapters without the zoom hold still through their stop and part only as they leave (the lift ran during the hold)
rep("var e = clamp((vh - r.top) / vh, 0, 1.2), x = clamp(-r.top / vh, 0, 1);", "var e = clamp((vh - r.top) / vh, 0, 1.2), x = clamp((vh - r.bottom) / vh, 0, 1);")

# Pantone: the card falls onto the palette as the row comes up, rings the water, then floats; no pin, no held screen
old_coty = s[s.index("  /* ---------- Colour of the Year: the chip falls"):s.index("  /* ---------- the brands: one held screen")]
NEW_COTY = """  /* ---------- Colour of the Year, in the close: the chip falls onto the palette as its row comes up, rings the water, floats ---------- */
  (function () {
    var row = document.querySelector('.pm-coty2'); if (!row || RM) return;
    var card = row.querySelector('.coty-card'), parts = [].slice.call(row.querySelectorAll('.coty-txt > *')), landed = false;
    var ez = function (x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };
    (function tick() {
      var vh = innerHeight, r = row.getBoundingClientRect();
      if (r.bottom > -vh * 0.2 && r.top < vh * 1.2) {
        var f = Math.max(0, Math.min(1, (vh * 0.98 - r.top) / (vh * 0.42))), t = performance.now() / 1000, y, rot, sc = 1;
        if (f < 1) { y = -(vh * 0.7) * (1 - f * f); rot = -28 + 34 * f; if (landed && f < 0.8) landed = false; }
        else {
          if (!landed) { landed = true; card.dataset.t = t; var b = card.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height * 0.7 + scrollY;
            if (window.__seaRing) { window.__seaRing(cx, cy, 1.6); setTimeout(function () { window.__seaRing(cx - 30, cy + 10, 0.9); }, 260); setTimeout(function () { window.__seaRing(cx + 36, cy - 6, 0.7); }, 520); } }
          var since = t - parseFloat(card.dataset.t || t);
          y = Math.sin(t * 1.5) * 5 + Math.exp(-since * 4) * 14; rot = 6 + Math.sin(t * 1.1) * 2.2; sc = 1 - Math.exp(-since * 4) * 0.04;
        }
        card.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
        card.style.opacity = f === 0 ? '0' : '1';
        parts.forEach(function (x, j) { var a = ez((f * 1.4 - j * 0.15) / 0.6); x.style.opacity = a.toFixed(3);
          x.style.transform = 'translate3d(0,' + ((1 - a) * 24).toFixed(1) + 'px,0)'; });
      }
      requestAnimationFrame(tick);
    })();
  })();

"""
s = s.replace(old_coty, NEW_COTY, 1)


# ---------- entrances (Alex, 2026-12-20: the hero's and 05's "pojavlenije ochen' slaboje") ----------
rep("""        I.frame.animate([{ transform: 'translateY(80px) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1500, easing: 'cubic-bezier(.2,.7,.2,1)' });
        I.vid.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1400, delay: 200, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'backwards' });""",
"""        // the site surfaces from the sea: a thin line of it draws out from the centre like a horizon, opens to the full frame while
        // the picture settles from a closer look, and the water rings at the line's two ends
        I.frame.animate([{ clipPath: 'inset(calc(50% - 1px) 50% calc(50% - 1px) 50%)', easing: 'cubic-bezier(.7,0,.25,1)' },
          { clipPath: 'inset(calc(50% - 1px) 0% calc(50% - 1px) 0%)', offset: .34, easing: 'cubic-bezier(.75,0,.12,1)' },
          { clipPath: 'inset(0% 0% 0% 0%)' }], { duration: 2100, fill: 'backwards' });
        I.vid.animate([{ transform: 'scale(1.28)' }, { transform: 'scale(1.28)', offset: .3 }, { transform: 'none' }], { duration: 2700, easing: 'cubic-bezier(.3,.5,.1,1)' });
        var fr = I.frame.getBoundingClientRect(), ly = fr.top + fr.height / 2 + scrollY;
        setTimeout(function () { if (window.__seaRing) { window.__seaRing(fr.left, ly, 1.5); window.__seaRing(fr.right, ly, 1.5); } }, 700);
        setTimeout(function () { if (window.__seaRing) { window.__seaRing(fr.left + 40, ly + 30, .8); window.__seaRing(fr.right - 40, ly - 30, .8); } }, 1050);""")
# 05: the boat's own film waits fixed under the page and is uncovered by the chapter's leading edge (no block sliding up), from a
# closer look and out of the dark water; it holds full screen while she runs at the camera, then sets into its frame, words last
rep("var span = Math.max(1, r.height - vh), p = clamp(-r.top / span, 0, 1), q = ease2(p / 0.5), u = 1 - q;",
    "var span = Math.max(1, r.height - vh), p = clamp(-r.top / span, 0, 1), cv = c.cover && !mob(), q = cv ? ease2((p - 0.1) / 0.45) : ease2(p / 0.5), u = 1 - q;\n"
    "          var rv = cv ? ease(1 - r.top / vh) : 1, rin = cv ? Math.max(0, r.top) : 0;\n"
    "          if (cv) { if (c.pt != null && c.pt >= vh * 0.97 && r.top < vh * 0.97) { var pl = c.vid.__pl; if (pl && pl.list && pl.part) { pl.part = 0; c.vid.src = pl.list[0]; } try { c.vid.currentTime = 0; } catch (er) {} } c.pt = r.top; }")
rep("var sc = 1 + (c.B.s - 1) * u;", "var sc = (1 + (c.B.s - 1) * u) * (1 + 0.16 * (1 - rv));")
rep("if (!c.intro || started) c.film.style.transform = 'translate3d(' + (c.B.dx * u).toFixed(1) + 'px,' + (c.B.dy * u + xo * vh * 0.06).toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';",
    "if (!c.intro || started) c.film.style.transform = 'translate3d(' + (c.B.dx * u).toFixed(1) + 'px,' + (c.B.dy * u + xo * vh * 0.06 - rin).toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';\n"
    "          if (cv) c.film.style.opacity = (0.2 + 0.8 * rv).toFixed(3);")
rep("put(c.chip, win(q, 0.3, 0.35), zs * 120,", "var w0 = cv ? 0.64 : 0.3, wj = cv ? 0.68 : 0.38, wc = cv ? 0.78 : 0.62, wd = cv ? 0.2 : 0.35, wq = cv ? 0.04 : 0.07;\n          put(c.chip, win(q, w0, wd), zs * 120,")
rep("c.words.forEach(function (w, j) { put(w, win(q, 0.38 + j * 0.07, 0.35), zs * 160,", "c.words.forEach(function (w, j) { put(w, win(q, wj + j * wq, wd), zs * 160,")
rep("put(c.cap, win(q, 0.62, 0.35), zs * 120,", "put(c.cap, win(q, wc, wd), zs * 120,")

exec(io.open(os.path.join(HERE, '_build_b_strip06.py'), encoding='utf-8').read())
io.open(DST, "w", encoding="utf-8", newline="\n").write(s)
print("ok", len(s))
