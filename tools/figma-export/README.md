# Case page → Figma, layered, 1920

Used on 2026-12-22 for Ferrari of Puerto Rico and Prestige Marine (Figma file AAN RESSELER 2027,
page PORTFOLIO, node 194:48; FPR frames at x 20628, Prestige Marine at x 22788).

1. Serve the project root: `python3 -m http.server 8642 --bind 127.0.0.1`
2. Snap: `node snap-fpr.js` writes `fpr-1920.html` (14 frames).
   `node snap-pm.js '<json list of [name, section index, scroll fraction]>' pm` writes `pm-1920.html`
   (the list used is in the commit that added this folder / below).
3. Check: `node cmp.js pm-1920.html` renders each frame to out-N.png; compare with the ref-*.png screenshots.
4. Figma MCP: `html_to_figma` (fileKey, nodeId 194:48, cssSelector `.fz`, a fresh promptId) → POST the html to the
   returned URL with `curl -X POST -H "Content-Type: text/html" --data-binary @file.html <url>`, then rename and place
   the frames with `use_figma`.

What the walkers do: flatten the page into absolutely placed layers (text stays live text, boxes stay boxes), carry
opacity and clip (overflow / clip-path inset), draw img / video / canvas into images with their CSS filter, keep
::before / ::after shades at their z position, put the header and rail on top. walk-pm adds: WebGL canvases and
iframes / the tilted Pantone card are shot alone in the browser and placed as images.
Playwright path and GPU flags are for the Mac (`--use-angle=metal`); on Windows use `--use-angle=d3d11`.

Prestige Marine list: [["00 · Opening",0,0],["01 · Hero",1,0.55],["02 · Inventory",2,0.35],["03 · Search",3,0.55],
["04 · Boat detail page",4,0.15],["05 · Inquire",5,0.55],["06 · Phone",6,0.35],["07 · Brand pages",7,0.15],
["About",8,0.55],["08 · Brand kit",9,0.55],["Close · Aqua Splash",10,0.5],["Next case",11,0]]
Fonts missing in Figma: Ferrari Sans (FPR, 44 layers), Abril Display (Prestige titles, 18 layers).
