# Variant G: built section by section, from the opening down. Shares E's header, footer, base styles and generic script.
import hashlib
import os
HERE = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/') + '/'
E = HERE + 'e/'
G = HERE + 'g/'
D = HERE + '../../'
rd = lambda p: open(p, encoding='utf8').read()

hero_css = rd(G + 'hero.css').replace(
  '  .gx-poster { object-fit: none; object-position: 50% 50%; width: 100%; }',
  '  .gx-poster { inset: auto; left: -17.5%; top: 50%; width: 135%; height: auto; transform: translateY(-50%); }')
css = rd(E + 'e.css') + '\n' + hero_css + '\n' + rd(G + 'home.css') + '\n' + rd(G + 'ch3.css') + ''.join('\n' + rd(G + n) for n in ('fin.css',))
CV = hashlib.md5(css.encode('utf8')).hexdigest()[:8]

head = rd(E + 'head.html')
head = head.replace(head[head.index('<!-- CASE PAGE'):head.index('-->') + 3],
  '''<!-- CASE PAGE, Ferrari of Puerto Rico, variant G (2026-12-28), built section by section from the opening down. The opening:
     the Ferrari Luce live, from Ferrari's own configurator film (200 frames per colour): the scroll turns it, the pointer turns
     it a little, the visitor paints it in the five colours Ferrari filmed. -->''')
head = head.replace('ferrari-of-puerto-rico-d.css?v=13', 'ferrari-of-puerto-rico-g.css?v=' + CV)
head = head.replace('<body class="pf-body rs-body">', '<body class="pf-body ex-body">')
script = rd(E + 'script.js')
tail = '<script src="../fx/mobile-chrome.js'
script = script.replace(tail, rd(G + 'hero.js') + rd(G + 'home.js') + rd(G + 'ch3.js') + rd(G + 'fin.js') + tail, 1)
import re
main = re.sub(r'  <!-- @include ([^>]*?) \(build_g.py\) -->', lambda m: '\n'.join(rd(G + n).rstrip('\n') for n in m.group(1).split()), rd(G + 'main.html'))
html = head + rd(E + 'header.html') + '\n' + main + '\n' + rd(E + 'footer.html') + '\n\n' + script
open(D + 'ferrari-of-puerto-rico-g.html', 'w', encoding='utf8', newline='\n').write(html)
open(D + 'ferrari-of-puerto-rico-g.css', 'w', encoding='utf8', newline='\n').write(css)
print('built G', len(html), CV)
