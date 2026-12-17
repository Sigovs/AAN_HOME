# All Auto Network — Dealer Login (hand-off, 2026-12-17)

The dealer sign-in page, desktop and mobile, ready to connect to the backend.
Design: "Cockpit 2" (site version v2), approved by the art director.

Static HTML, CSS and JS: no build step, no framework, no npm packages.
**The page makes no third-party requests.** Fonts are served from this folder, with no Google Fonts or CDN calls.
That means the page needs nothing from a cookie-consent banner.

> **Temporary: the navigation goes to the current live site.** Logo, menu (Home, Portfolio, Services, About, Contact),
> header Login and footer links all point to the existing pages on **https://www.allautonetwork.com/** for now, because
> the new site is still being designed. Keep them that way at launch; they will be switched to the new pages later.

## Run it

Serve this folder with any static server and open `/login/`:

```
python -m http.server 8080      # then http://localhost:8080/login/
```

Open it over http, not as `file://`, because the WebGL scene loads its images by URL.

## What is where

Every file here is used by the page; nothing else is needed.


```
login/index.html          the page
login/e.css               page layout, form, notice, phone layout
login/ck2.css             the background scene (layers, fallback, reduced motion)
login/e.js                form logic: show/hide password, validation, submit
login/card.js             the notice (announcement) pop-up / phone strip and sheet
login/cockpit2.js         the WebGL background: photo layers, rain on glass, night grade, motion
login/media/              scene images (webp) and the sample notice picture
fx/mobile-chrome.css|js   the phone header and footer (shared by every page of the site)
services/services.css     base header/footer styles (shared)
website-development/detail.css   base page styles (shared)
fonts-new/                fonts (WOFF2), font CSS, the logo
wp-content/…              favicons and the base logo file
```

The folder mirrors the site's paths, so the relative links work unchanged.
Keep that structure, or update the paths in `login/index.html` and in the CSS `url()`s if you move files.

## Connect the sign-in

The form is in `login/index.html`:

```html
<form id="le-form" class="le-form" method="post" action="#" novalidate>
  <input id="user"     name="username" type="text"     autocomplete="username" …>
  <input id="password" name="password" type="password" autocomplete="current-password" …>
```

1. **Set `action`** to the sign-in endpoint.
   - **Today the live login** (www.allautonetwork.com/login/) posts `username` and `password` to
     `https://reseller.aansupport.com/login.php?sf=login`. The field names here match it. If you keep that system,
     that URL is the `action`. (The live form's submit button also carries `name="wp-submit"`; check whether the
     endpoint needs it, and add `<input type="hidden" name="wp-submit" value="">` if so.)
   - Client-side, `e.js` checks that neither field is empty.
   - It then submits the form as an ordinary `POST` with `username` and `password`.
   - While `action="#"`, the page stays a mockup and shows "Mockup: sign-in is not connected yet."
   - Add a CSRF token as a hidden input inside the form if your backend needs one. It is posted with the rest.
2. **On success**, redirect to the dealer system.
3. **On failure**, return this page with:
   - the message text inside `<p class="le-msg" id="le-msg" role="status" aria-live="polite">…</p>`;
   - `class="is-bad"` on the wrong input(s), which turns their underline red.

   The message clears as soon as the user types. Use your system's own wording. Do not invent new copy.
4. **Forgot password: to confirm.** The live login has no such link today. Set the `href` of
   `<a class="le-forgot" … data-wire="forgot-password">` to the system's reset page, or remove the link if there is none.
5. **Help:** the call button uses `tel:+18477820300` (the live number) and the message button
   `mailto:support@allautonetwork.com` (confirmed by AAN).

## The notice (announcement): content comes from the backend

The notice is a message to dealers above the sign-in, for example Holiday Hours, an outage, or news. **Its content is
managed on the backend by AAN staff, without a developer**, exactly as today. The front end in this package only
displays whatever the server puts on the page. It does not fetch, store or edit notices.

**Today** the live login page is WordPress, and the notice is an **Elementor text widget** on that page. Staff type it
there; WordPress outputs its HTML.

**What the backend has to do:** render the current notice's HTML inside the aside in `login/index.html`, server-side,
on every page load:

```html
<aside class="le-card">
  … the notice's HTML …
</aside>
```

- **The login stays on WordPress:** output the same Elementor text widget (or an equivalent field or option that staff
  edit in WP admin) inside this aside. Nothing else changes for staff.
- **The login moves to the dealer system:** it needs an equivalent place where staff edit the notice. That system
  renders the same HTML into the aside.
- **No notice:** leave the aside empty. The card, the phone strip and the footer's Notice switch then do not appear.
  WordPress's empty `<p>&nbsp;</p>` counts as empty.

The aside currently holds **sample** content (Holiday Hours). Replace it with the real, server-rendered content.

The HTML it understands is the plain output of a text editor:

| In the notice's HTML | How it is shown |
|---|---|
| `<p><img …></p>` (optional, "Add Media") | the picture across the top |
| `<h2>Title</h2>` (Heading 2) | the title |
| `<ul><li>Thursday, December 24, 2026 \| Closed</li>…</ul>` (a bulleted list, "date \| status") | date and status rows; the status after `\|` is shown in gold |
| `<p>…</p>` (paragraphs) | the note |
| `class="outage"` on the aside (e.g. the widget's CSS class) | red status (for outages) |

Display is all handled by `card.js`; there is nothing to build:

- **Desktop:** a pop-up card on the right, about 1.2 s after load.
- **Phone:** a folded strip under the header. Tapping it opens a bottom sheet.
- **Short phones** (640 px tall or less): no strip, a gold dot on the footer's "Notice" switch instead.
- **Closing:** remembered in the browser (`localStorage`, key `aan-login-notice-seen`) for that notice's text only.
  A new or changed notice shows again on its own. No backend state is needed.
- **The "Notice" switch** in the footer reopens it.

## Header and footer

The header and footer are the site's. They are **nearly final**, and small changes may still come from design.

- **Links point to the current live site, www.allautonetwork.com** (the new site is still being designed):
  Home `/`, Portfolio `/portfolios/`, Services `/services/`, About `/about/`, Contact `/contact/`,
  Privacy Policy `/privacy-policy`, Sitemap `/sitemap.xml`, and the header Login `/login/` (this page).
  They will move with the new site later.
- **The Login button in the header** is styled as "current page" here, on purpose.
- **Phone:**
  - the header stays fixed;
  - the menu opens full screen;
  - the logo's name folds away only on pages that scroll, so on the login it never folds.

## Please do not change

- The layout, type, colours, spacing, the scene, or the motion. Ask design first.
- The breakpoint is 992 px: desktop at 992 px and wider, phone/tablet below. Phone rules live inside `@media (max-width: 991px)`.
- The `?v=` numbers on CSS/JS links are cache-busters. Raise one when you change that file.

## Already handled (verified 2026-12-17)

- **Widths:** checked at 1920, 1440 and 1024 on desktop; 768 on tablet; 390x844, 390x664 (Safari's visible area) and 375x553 (iPhone SE) on phone.
- **Layout:** no horizontal scroll. The phone page fits one screen with no scroll.
- **Clean load:** no console errors, no failed requests, no third-party requests.
- **Accessibility floors:** functional text is 14 px or larger. Touch targets are at least 44 px. Inputs are 16 px, so iOS does not zoom.
- **Contrast:** AA on the rendered page.
- **Reduced motion** (`prefers-reduced-motion`) shows one still frame of the scene with the same framing. Nothing moves.
- **Without WebGL 2**, the photo layers show as plain images. The form works either way.
- **Keyboard:**
  - the notice's open sheet is modal: the page behind it is inert, focus stays inside, Escape closes it;
  - the menu closes on Escape.

## Not yet verified on real hardware

iOS Safari on a device (keyboard opening, safe areas, the address bar resizing), WebGL on older phones, and VoiceOver/TalkBack.

## Licences

The fonts are under the SIL Open Font License: Archivo and Big Shoulders Display.
The images are AAN's own.

Questions on design: the AAN art director.
