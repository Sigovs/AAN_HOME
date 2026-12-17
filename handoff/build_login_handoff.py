# Rebuilds the dealer-login hand-off for the dev team from the live login page (login/k2_v2.html), so the package and
# its published links stay current. Run from the project root:  python handoff/build_login_handoff.py
# What it does (each step as agreed with Alex, 2026-12-17):
#  - copies ONLY the files the page loads (desktop and phone, menu and notice open), mirroring the site's paths;
#  - fonts served from the package (fonts-new/fonts-local.css + webfonts/), no Google request;
#  - review-only switches removed (versions list, version switch, URL review parameters in the scripts);
#  - every navigation link points to the CURRENT live site www.allautonetwork.com (temporary, until the new site);
#  - the form field is "username" (the live system's); action="#" until the devs wire it;
#  - the notice holds SAMPLE content (Holiday Hours) as the server will render it;
#  - writes LOGIN PAGE/handoff-login/ and its zip, and the published copy handoff/login-2026-12-17/ + the zip.
import io, os, re, shutil, zipfile

ROOT = os.getcwd()
WORK = os.path.join(ROOT, 'LOGIN PAGE', 'handoff-login')
PUB = os.path.join(ROOT, 'handoff', 'login-2026-12-17')
ZIP_NAME = 'AAN-login-handoff-2026-12-17.zip'
LIVE = 'https://www.allautonetwork.com/'
FILES = ['login/e.css', 'login/ck2.css', 'login/e.js', 'login/card.js', 'login/cockpit2.js',
         'login/media/ck2-back.webp', 'login/media/ck2-driver-3.webp', 'login/media/ck2-driver-3-closed.webp', 'login/media/ck2-pillar.webp',
         'login/media/announce/christmas.jpg', 'fonts-new/v2-fonts.css', 'fonts-new/logo-v2-name-white.svg',
         'services/services.css', 'website-development/detail.css', 'fx/mobile-chrome.css', 'fx/mobile-chrome.js',
         'wp-content/uploads/fbrfg/apple-touch-icon.png', 'wp-content/uploads/fbrfg/favicon-32x32.png',
         'wp-content/themes/hello-elementor/assets/images/brand-logo.svg']
KEEP = ['README.md', 'fonts-new/fonts-local.css', 'fonts-new/webfonts']     # written once by hand; kept across rebuilds

def sub(s, pat, new, flags=0, must=True):
    s2, n = re.subn(pat, new, s, flags=flags)
    if must and not n: raise SystemExit('pattern not found: ' + pat)
    return s2

# 1. fresh copy, keeping the hand-written README and the local fonts
for name in os.listdir(WORK):
    p = os.path.join(WORK, name)
    if name in ('README.md', 'fonts-new'): continue
    shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
fn = os.path.join(WORK, 'fonts-new')
for name in os.listdir(fn):
    if name not in ('fonts-local.css', 'webfonts'):
        os.remove(os.path.join(fn, name))
for rel in FILES:
    d = os.path.join(WORK, rel); os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy2(os.path.join(ROOT, rel), d)

# 2. the page
s = io.open(os.path.join(ROOT, 'login', 'k2_v2.html'), encoding='utf-8').read()
s = sub(s, r'<link rel="preconnect" href="https://fonts\.(?:googleapis|gstatic)\.com"[^>]*>\n', '')
s = sub(s, r'<link href="https://fonts\.googleapis\.com/css2[^>]*>\n', '<link rel="stylesheet" href="../fonts-new/fonts-local.css">\n')
s = sub(s, r'<link rel="stylesheet" href="\.\./fonts-new/fonts\.css[^"]*">\n', '', must=False)
s = sub(s, r'<script src="lv-switch\.js[^"]*" defer></script>\n', '', must=False)
s = sub(s, r'<script src="\.\./fx/arrive\.js[^"]*"></script>\n', '', must=False)      # page transitions between site pages: none in the package
s = sub(s, r'<script src="\.\./fx/version-switch\.js[^"]*" defer></script>\n', '', must=False)
s = sub(s, r'<!-- data-xp: .*?-->\n', '', must=False)
s = s.replace('<a class="logo" href="../index_v2.html">', '<a class="logo" href="' + LIVE + '">')
s = s.replace('<li><a href="../index_v2.html">Home</a></li>', '<li><a href="' + LIVE + '">Home</a></li>')
s = re.sub(r'<li><a (?:data-off aria-disabled="true"|href="[^"]*portfolio[^"]*")>Portfolio</a></li>', '<li><a href="' + LIVE + 'portfolios/">Portfolio</a></li>', s)
s = s.replace('<li><a href="../services/index_v2.html">Services</a></li>', '<li><a href="' + LIVE + 'services/">Services</a></li>')
s = s.replace('<li><a data-off aria-disabled="true">About</a></li>', '<li><a href="' + LIVE + 'about/">About</a></li>')
s = s.replace('<li><a data-off aria-disabled="true">Contact</a></li>', '<li><a href="' + LIVE + 'contact/">Contact</a></li>')
s = s.replace('href="index_v2.html" aria-current="page"', 'href="' + LIVE + 'login/" aria-current="page"')
s = s.replace('<a data-off aria-disabled="true">Privacy Policy</a>', '<a href="' + LIVE + 'privacy-policy">Privacy Policy</a>')
s = s.replace('<a data-off aria-disabled="true">Sitemap</a>', '<a href="' + LIVE + 'sitemap.xml">Sitemap</a>')
s = s.replace('name="email" type="text"', 'name="username" type="text"')
NOTE = ('  <aside class="le-card">\n'
        '    <!-- THE NOTICE: render the announcement widget\'s HTML here (see README). Empty = no notice. This is SAMPLE content. -->\n'
        '    <p><img src="media/announce/christmas.jpg" alt="" width="960" height="540"></p>\n'
        '    <h2>Holiday Hours</h2>\n'
        '    <ul><li>Thursday, December 24, 2026 | Closed</li><li>Friday, December 25, 2026 | Closed</li><li>Thursday, December 31, 2026 | Close @ 1:00pm</li><li>Friday, January 1, 2027 | Closed</li></ul>\n'
        '    <p>Technical Support will be available for emergency issues as always during closed office hours. You can reach support in the system, by sending an email to support, or by leaving a voicemail on the tech support phone line.</p>\n'
        '  </aside>')
s = sub(s, r'  <aside class="le-card"></aside>', NOTE)
s = s.replace('<form id="le-form" class="le-form" method="post" action="#" novalidate>',
              '<!-- BACKEND: set action to the sign-in endpoint (POST: username, password). Today the live login posts to\n'
              '           https://reseller.aansupport.com/login.php?sf=login . With action="#" the page is a mockup. -->\n'
              '      <form id="le-form" class="le-form" method="post" action="#" novalidate>')
s = s.replace('<head>', '<head>\n<!-- All Auto Network: Dealer Login, the hand-off build for the dev team. Design: "Cockpit 2" (v2). See ../README.md. -->', 1)
for bad in ('../index_v2.html', '../services/index_v2.html', '../portfolio/', 'googleapis', 'version-switch', 'lv-switch', 'arrive.js'):
    if bad in s: raise SystemExit('left in the page: ' + bad)
io.open(os.path.join(WORK, 'login', 'index.html'), 'w', encoding='utf-8', newline='').write(s)

# 3. the scripts: review switches out, the approved values fixed
p = os.path.join(WORK, 'login', 'cockpit2.js'); c = io.open(p, encoding='utf-8').read()
for pat, new in [
    (r"  // REVIEW: \?drv=day.*\n  var drv = \(location\.search\.match\([^;]*;\n", "  var drv = null;\n"),
    (r"  // REVIEW: \?screen=0.*\n  var SCREEN = [^\n]*\n", "  var SCREEN = true;\n"),
    (r"  // REVIEW: \?lift=0[^\n]*\n  var LIFT = [^\n]*\n", "  var LIFT = 1;\n"),
    (r"  // REVIEW: \?soft=0[^\n]*\n  var SOFT = [^\n]*\n", "  var SOFT = 7;\n"),
    (r"var PIL_BLUR = [^\n]*\n", "var PIL_BLUR = 4;\n"),
    (r"  var MZOOM_SET = [^\n]*\n", "  var MZOOM_SET = false;\n"),
    (r"  var MSPAN = [^\n]*\n", "  var MSPAN = 0.348;   // the share of the photo's width a phone shows (the art director's frame)\n"),
    (r"  var MZOOM = parseFloat[^\n]*\n", "  var MZOOM = 0.36;\n"),
    (r"  var MLIGHT = [^\n]*\n", "  var MLIGHT = 0.6;\n"),
    (r"  var MTOP = [^\n]*\n", "  var MTOP = 0;\n"),
    (r"  var MX = [^\n]*\n", "  var MX = 0.406;\n"),
    (r"  var ZOOM = parseFloat[^\n]*\n", "  var ZOOM = 0.9;\n"),
    (r"  var HOLD = [^\n]*\n", "  var HOLD = false;\n"),
    (r"\(/\[\?&\]look=1/\.test\(location\.search\) \? \['closed', 'down'\] : \['closed', 'closed'\]\)", "['closed', 'closed']"),
    (r"  // Alex, 2026-12-16: \"golovu ne nado dvigat'\"[^\n]*\n  if \(/\[\?&\]look=1/\.test\(location\.search\)\) \{\n[^\n]*\n[^\n]*\n  \}\n", ""),
    (r"gl\.uniform1f\(U\.uRain, /\[\?&\]rain=0/\.test\(location\.search\) \? 0 : 1\);[^\n]*", "gl.uniform1f(U.uRain, 1);")]:
    c = sub(c, pat, new)
c = re.sub(r" REVIEW: \?[^\n]*", "", c)
if 'location.search' in c: raise SystemExit('cockpit2.js still reads the URL')
io.open(p, 'w', encoding='utf-8', newline='').write(c)
p = os.path.join(WORK, 'login', 'card.js'); c = io.open(p, encoding='utf-8').read()
i = c.index('  var SAMPLES = ['); j = c.index('  build();', i); c = c[:i] + c[j:]
c = c.replace("   Until the widget is wired, the card shows sample 1, the live Holiday Hours notice word for word.\n", "")
c = c.replace("   REVIEW ONLY, with ?review=1: ?msg=2..6 loads the layout samples (not AAN's words). */", "   The content is rendered by the server (see README: the notice). */")
if 'location.search' in c or 'SAMPLES' in c: raise SystemExit('card.js still has review samples')
io.open(p, 'w', encoding='utf-8', newline='').write(c)
p = os.path.join(WORK, 'login', 'e.js'); c = io.open(p, encoding='utf-8').read()
c = sub(c, r"var DEMO_REFUSE = /\[\?&\]demo=wrong/\.test\(location\.search\);", "var DEMO_REFUSE = false;")
if 'location.search' in c: raise SystemExit('e.js still reads the URL')
io.open(p, 'w', encoding='utf-8', newline='').write(c)

# 4. the zip, and the published copy
zp = os.path.join(ROOT, 'LOGIN PAGE', ZIP_NAME)
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for d, _, fs in os.walk(WORK):
        for f in fs:
            full = os.path.join(d, f); z.write(full, os.path.relpath(full, WORK).replace(os.sep, '/'))
if os.path.isdir(PUB): shutil.rmtree(PUB)
shutil.copytree(WORK, PUB)
shutil.copy2(zp, os.path.join(ROOT, 'handoff', ZIP_NAME))
n = sum(len(fs) for _, _, fs in os.walk(WORK))
print('hand-off rebuilt:', n, 'files;', os.path.getsize(zp) // 1024, 'KB zip')
