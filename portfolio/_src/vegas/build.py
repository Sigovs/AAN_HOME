"""Vegas Auto Gallery case page, round 5 "The Gallery" (2026-12-29; idea: CREATIVE-r5.md, direction A; plan: PLAN-r5.md).
Writes the <main> of portfolio/vegas-auto-gallery.html between the shared header and footer (both kept byte for byte), the
page's head comment, its font link and the ?v= of its own css/js.

The idea: Vegas Auto Gallery calls itself a gallery, so its website is hung the way a gallery hangs work: one page to a wall,
a museum label beside it, and the Las Vegas night let in only in the one dark projection room (room 4, the client's own film).

Markup is the static column every path starts from (no script, reduced motion): each room in flow, its work's poster linked
to the live page, every label in plain HTML. The script (vegas-auto-gallery.js) adds the pins' class, the lights, the label
entrances and plays the recordings. Usage: python3 portfolio/_src/vegas/build.py"""
import os, re, hashlib
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
HTML = os.path.join(ROOT, 'vegas-auto-gallery.html')
M = 'media/case/vegas-auto-gallery/'
SITE = 'https://www.vegasautogallery.com'
PH = '(max-width: 743.98px)'   # the phone; desktop hangs from 744
VDP = '/used-vehicle-2023-ferrari-812-gts-base-c-6923/'
CAR = '2023 Ferrari 812 GTS Base'   # the card title on the live site, 2026-12-29 (in stock, 14 photos, no sash)

def ver(f):
  p = os.path.join(ROOT, M, f)
  return '?v=' + hashlib.md5(open(p, 'rb').read()).hexdigest()[:8] if os.path.exists(p) else ''

def work(name, path, aria, w, h, cls='', phone=None, eager=False, film=False):
  """one hung work: the poster (picture) under the recording, linked to its live page. phone = (file, w, h) for < 744."""
  src = f'<source media="{PH}" srcset="{M}{phone[0]}.webp{ver(phone[0] + ".webp")}" width="{phone[1]}" height="{phone[2]}">' if phone else ''
  dm = f' data-src-m="{M}{phone[0]}.mp4{ver(phone[0] + ".mp4")}"' if phone else ''
  ld = 'eager" fetchpriority="high' if eager else 'lazy'
  ar = f'--ar:{w}/{h};' + (f'--arm:{phone[1]}/{phone[2]};' if phone else '')
  return (f'<a class="vg-w{" " + cls if cls else ""}" href="{SITE}{path}" rel="noopener" target="_blank" style="{ar}" aria-label="{aria} (opens the live site)"'
          f'{" data-film" if film else ""}>'
          f'<picture>{src}<img src="{M}{name}.webp{ver(name + ".webp")}" alt="" loading="{ld}" decoding="async" width="{w}" height="{h}"></picture>'
          f'<video data-src="{M}{name}.mp4{ver(name + ".mp4")}"{dm} muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video></a>')

def still(name, path, aria, w, h, phone):
  return (f'<a class="vg-w vg-w--still" href="{SITE}{path}" rel="noopener" target="_blank" style="--ar:{w}/{h};--arm:{phone[1]}/{phone[2]}" aria-label="{aria} (opens the live site)">'
          f'<picture><source media="{PH}" srcset="{M}{phone[0]}.webp{ver(phone[0] + ".webp")}" width="{phone[1]}" height="{phone[2]}">'
          f'<img src="{M}{name}.webp{ver(name + ".webp")}" alt="" loading="lazy" decoding="async" width="{w}" height="{h}"></picture></a>')

def label(n, title, facts, credit='Built by All Auto Network', cls=''):
  """the museum label: number and title, the facts, the credit. Plain facts at reading size (16 px)."""
  def fact(f):
    if isinstance(f, tuple):   # (desktop words, phone words): the phone hangs the phone recording, so its label says so
      return f'<span class="vg-d-only">{f[0]}</span><span class="vg-m-only">{f[1]}</span>'
    return f'<span>{f}</span>'
  return (f'<div class="vg-lb{" " + cls if cls else ""}"><p class="vg-t">{n} / {title}</p>'
          f'<p class="vg-fx">' + ''.join(fact(f) for f in facts) + '</p>' + (f'<p class="vg-cr">{credit}</p>' if credit else '') + '</div>')

def wall(name, lb, h1=False):
  """the wall text: the room's name large on the wall (DS display face) and its label beside it, on the name's foot line"""
  tag = 'h1' if h1 else 'h2'
  return f'<div class="wrap vg-wt" data-wt><{tag} class="vg-name">{name}</{tag}>{lb}</div>'

PHONE_FACTS = 'Website, phone, recorded at 780&nbsp;x&nbsp;1688'
DESK_FACTS = 'Website, desktop, recorded at 1920&nbsp;x&nbsp;1200'
PAIR_FACTS = ('Website, desktop and phone, recorded at 1920&nbsp;x&nbsp;1200 and 780&nbsp;x&nbsp;1688', PHONE_FACTS)
BOTH = (DESK_FACTS, PHONE_FACTS)

def pair(d, m, path, aria, flip=False):
  """a desktop recording and the same page on the phone, one foot line, one height"""
  return (f'<div class="vg-pair{" vg-pair--flip" if flip else ""}">'
          + work(d, path, aria + ', desktop', 1920, 1200, cls='vg-w--desk')
          + work(m, path, aria + ', phone', 780, 1688, cls='vg-w--phone') + '</div>')

def room(n, kind, wt, inner, pin=None, ground='wall', lights=False, after='', first=False):
  pa = f' data-pin style="--pin:{pin}"' if pin else ''
  if first:   # the opening: the wall text and the work on one screen
    body = f'<div class="vg-st vg-st--open">{wt}<div class="wrap vg-f">{inner}</div></div>'
  else:
    body = f'{wt}<div class="vg-pin"{pa}><div class="vg-st"><div class="wrap vg-f">{inner}</div></div></div>{after}'
  return (f'  <section class="vg-room vg-r{n}" id="room-{n}" data-room="{n}" data-ground="{ground}" data-hang="{kind}"{" data-lights" if lights else ""}>\n'
          f'    {body}\n  </section>\n')

R1 = room(1, 'pair', wall('Vegas Auto Gallery', label('01', 'Home', ['vegasautogallery.com, 2026', PAIR_FACTS, 'Vegas Auto Gallery, Las Vegas, NV']), h1=True),
  pair('d-home', 'm-home', '/', 'Home'), lights=True, first=True)

R2 = room(2, 'single', wall('The Collection', label('02', 'The Collection', ['vegasautogallery.com/<wbr>used-inventory, 2026', BOTH])),
  work('d-srp', '/used-inventory/', 'The Collection, the inventory page', 1920, 1200, phone=('m-srp', 780, 1688)), pin='70vh')

R3 = room(3, 'pair', wall('812 GTS', label('03', CAR, ['Vehicle page, vegasautogallery.com, 2026', PAIR_FACTS])),
  pair('d-vdp', 'm-vdp', VDP, f'Vehicle page, {CAR}', flip=True), pin='60vh')

FILM_LB = label('04', 'Las Vegas at night', ['Home page film, vegasautogallery.com', 'Video, 1920&nbsp;x&nbsp;1080, 28&nbsp;s'],
                credit='Vegas Auto Gallery&rsquo;s own film, set in the site by All Auto Network')
R4 = (f'  <section class="vg-room vg-r4" id="room-4" data-room="4" data-ground="ink" data-hang="projection">\n'
      f'    <div class="vg-pin" data-pin style="--pin:220vh;--pin-m:160vh"><div class="vg-st vg-st--film">'
      + work('f-film', '/', 'Las Vegas at night, the home page film', 1920, 1080, cls='vg-w--film', film=True)
      + f'</div></div>{wall("Las Vegas at night", FILM_LB)}\n  </section>\n')

R5 = room(5, 'pair', wall('Sell your car', label('05', 'Sell your car', ['vegasautogallery.com/<wbr>sell-your-car, 2026', PAIR_FACTS])),
  pair('d-sell', 'm-sell', '/sell-your-car/', 'Sell your car'), pin='50vh', lights=True)

R6 = room(6, 'pair', wall('Service', label('06', 'Service', ['vegasautogallery.com/<wbr>services, 2026', PAIR_FACTS])),
  pair('d-service', 'm-service', '/services/', 'Service', flip=True), pin='40vh')

R7 = room(7, 'pair', wall('Aftermarket', label('07', 'Aftermarket', ['vegasautogallery.com/<wbr>aftermarket-department, 2026', PAIR_FACTS])),
  pair('d-after', 'm-after', '/aftermarket-department/', 'Aftermarket'), pin='40vh')

R8 = room(8, 'frieze', wall('Golden Knights', label('08', 'Official luxury car partner of the Vegas Golden Knights', ['Home page footer, vegasautogallery.com, 2026', ('Website, desktop, still', 'Website, phone, still')])),
  still('d-gk', '/', 'The home page footer band, official luxury car partner of the Vegas Golden Knights', 2784, 690, ('m-gk', 684, 460)))

def col(t, lines):
  return f'<div class="vg-lb vg-col"><h2 class="vg-t">{t}</h2><p class="vg-fx">' + ''.join(f'<span>{l}</span>' for l in lines) + '</p></div>'

CLOSE = f'''  <section class="vg-close" id="close" data-ground="wall" aria-label="Where to find the gallery, and the credits">
    <div class="wrap vg-close-in">
      <div class="vg-cols">
        {col('Sales', ['5530 Rafael Rivera Way, Las Vegas, NV 89118', 'Mon&ndash;Fri 9&ndash;7, Sat 9&ndash;6'])}
        {col('Service', ['6551 Westwind Road, Suites 125&ndash;135, Las Vegas, NV', 'Mon&ndash;Fri 8&ndash;6, Sat 9&ndash;6'])}
        {col('The show', ['Vegas Auto Gallery, Las Vegas, NV, 2026, live', 'Pages: Home, The Collection, Vehicle page, Sell your car, Service, Aftermarket', 'Type in the site: Oswald and Roboto Condensed', 'Film: Vegas Auto Gallery', 'Built by All Auto Network'])}
      </div>
      <p class="vg-next"><a class="vg-next-a" href="pagani-of-miami.html"><span>Next case</span><b>Pagani of Miami</b></a></p>
    </div>
  </section>
'''

main = f'<main class="vg" id="case">\n{R1}{R2}{R3}{R4}{R5}{R6}{R7}{R8}{CLOSE}</main>\n'

s = open(HTML, encoding='utf-8').read()
s = re.sub(r'<main class="v[gs]" id="case">.*?</main>\n', lambda m: main, s, flags=re.S)
css = os.path.join(ROOT, 'vegas-auto-gallery.css'); js = os.path.join(ROOT, 'vegas-auto-gallery.js')
h = lambda p: hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]
s = re.sub(r'vegas-auto-gallery\.css\?v=\w+', 'vegas-auto-gallery.css?v=' + h(css), s)
s = re.sub(r'vegas-auto-gallery\.js\?v=\w+', 'vegas-auto-gallery.js?v=' + h(js), s)
s = re.sub(r'<link rel="preload" as="image" href="[^"]+"[^>]*>', f'<link rel="preload" as="image" href="{M}d-home.webp{ver("d-home.webp")}" fetchpriority="high">', s)
s = re.sub(r'family=Archivo:wght@[^"]*&display=swap', 'family=Archivo:wght@300;400;500;600;700&family=Big+Shoulders+Display:wght@100..900&display=swap', s)
s = re.sub(r'<body class="[^"]*">', '<body class="pf-body vg-body">', s)
HEAD = """<!-- CASE PAGE, Vegas Auto Gallery, round 5 "The Gallery" (2026-12-29; idea portfolio/_src/vegas/CREATIVE-r5.md, direction A;
     plan PLAN-r5.md; markup written by portfolio/_src/vegas/build.py). The client calls itself a gallery, so its website is hung
     the way a gallery hangs work: one page to a wall, a museum label beside it, and the Las Vegas night let in only in the one
     dark projection room (the client's own home page film, whole, at its own grade and speed). Every recording made frame by
     frame from the LIVE site www.vegasautogallery.com (accessibility button and cookie bar hidden, no placeholder cards, the
     home hero's featured card held on one car instead of fading through an empty card). -->"""
s = re.sub(r'<!-- CASE PAGE.*?-->', lambda m: HEAD, s, count=1, flags=re.S)
open(HTML, 'w', encoding='utf-8').write(s)
print('ok', len(s))
