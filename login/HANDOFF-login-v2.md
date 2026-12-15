# Dealer Login V2: handoff (2026-12-14)

This is where the login page stands. Branch `login-v2-wip` (not merged to `main`, so GitHub Pages is unchanged).
To continue on another machine:

```
git fetch origin && git checkout login-v2-wip
```

Then open the folder with Live Server and go to `login/y_v2.html`. The variant bar at the foot of the page switches
between the variants.

## Variants in the bar

| Bar | File | What it is |
|---|---|---|
| A Screen | `index_v2.html` | the first one: radar floor, wireframe car |
| F Kling | `f_v2.html` | generated drive-away clip, Kling 3 (`media/test/kling3.mp4`) |
| G Veo | `g_v2.html` | the same, Veo 3.1 |
| H Seedance | `h_v2.html` | the same, Seedance 2.5 |
| X Grain | `x_v2.html` | F with film grain, slight darkening, flying particles (`particles.js`) |
| **Y Roof** | `y_v2.html` | **live Three.js block model (`roof3d.js`). Alex: "ahujenno!!!!"** |

On F/G/H/X/Y, Login is only a trigger for the film or scene. It does not check the fields yet.
Removed: B (pit lane), C, D, E (Ferrari out of the box).

## Y Roof: what it is

- The pit building is built from rough boxes, after `wp-content/themes/hello-elementor/assets/images/home-bg.jpg`
  (the type of building, not a copy): a row of roll-up doors with small windows, a canopy with strip lamps, a
  second floor, a railing, and T-shaped light poles. In front: the apron, the pit lane, the pit wall, trees.
- The car is the GT3 R model from `website-development/gt3r.glb`, in grey clay, with no livery yet.
- The scene:
  - on arrival the box door rolls up and warm light falls out onto the wet apron;
  - on Login the headlights snap on, then the throttle blip: vapour lit red, the body rocks;
  - then the bite: a twitch and a little tyre smoke; the car rolls out, turns, and drives away up the lane,
    getting smaller;
  - a red reflection of the tail lights follows it on the wet asphalt.
- The weather:
  - wet ground: a mirror pass of the whole scene, blurred and streaked, strongest in the puddles;
  - fine rain all over the scene, plus drizzle in the headlight beams;
  - lightning all the time, every strike different: a full bolt, a small far one, or a cloud lit from inside;
    1–3 pulses; never more than one flash a second;
  - reduced motion: one still frame, no lightning, no rain.
- **Camera** in the bar turns on the free camera:
  - drag: turn;
  - wheel: zoom;
  - right-drag or ↑↓: higher / lower;
  - Alt + wheel: lens.
  The address bar keeps the angle (`?orbit=...`). **Copy link** sends it; that link becomes the default angle.
- **Notice** in the bar turns the announcement card on and off. The 1–6 sample switch was removed at Alex's
  request.
- Default camera: about 50 m from the box, 10.5 m high, 12° down, 37 mm. The car is small (about 100–130 px).
  This is a trade-off for a lane that runs into the frame.

## Open: how to get from the block model to realism (Alex's question, nothing decided)

Alex asked about textures and natural motion. **Remember this; maybe we try Blender at home.**

1. **Record the scene as video** (free): a fixed-timestep mode, frames → ffmpeg, 1080p/4K 60 fps, the same
   lightning on every take. Also record the passes from the same camera: depth, normals/edges, car mask,
   light pass.
2. **AI video-to-video over our scene** (paid, via fal, only when Alex says so):
   - the model paints photo texture;
   - geometry, path, rock and light timing stay ours, so the body cannot change shape;
   - car, headlights, red glow, vapour, rain and lightning are layered on top separately;
   - start with one 5 s test.
   - Risks: texture "boiling" from frame to frame, a distorted livery.
3. **Blender**: export the scene and the camera move (GLTFExporter), render in Cycles with real light and
   reflections, no AI artifacts.
   - Needs: materials, the #5 livery on the car, longer renders.
4. **Better 3D in the browser itself** (free):
   - turning and steering wheels (the GT3 R has them split on the service page, see `detail3d.js`);
   - suspension per wheel, nose dive, idle vibration;
   - CC0 textures (Poly Haven) for concrete, asphalt and doors;
   - the livery as a decal.

My recommendation: improve the 3D first (point 4) and record the passes (point 1). AI or Blender only after that.

## What Alex liked in the generated clips (keep these in any final version)

Full list in the project `CLAUDE.md`, the "Login" line of the feedback log. Short version:

- **Kling:** the car twitches and rocks on its springs at pull-off; tyre detail with a grey "chewing gum" smear;
  the red tail-light reflection on the asphalt.
- **Veo:** the crisp, saturated headlight switch-on.
  **HARD BAN:** the body never changes as the lights come on (Veo added a lit bar in the bumper).
- **Seedance:** particles in the headlight beams.
- **Most of all:** the car driving OUT of the box.
- **Night:** exhaust vapour on the throttle blip, lit red.

## Rules and open points

- **The film never costs the dealer time:**
  - the box opens only on the first visit of the day;
  - the drive-away lasts 1–1.5 s and runs while the system loads (in Y it is longer for now, for review).
- **OPEN:** how often dealers log in. A question to Chris was drafted.
- **Announcement:**
  - the card reads the Elementor widget (image, Heading 2, a "date | status" list, paragraphs, CSS class `outage`);
  - an English instruction for AAN staff was offered, not yet written.
- **fal:** nothing is sent until Alex says so.
- **Not checked yet:** 390 mobile, reduced motion on Y, the F/H Login trigger.
- **Never commit:** see the project `CLAUDE.md`. Add files by name. Do not push to `main` without Alex.

## Agreed direction (later the same day): block model first, then dress it

Alex loved this plan: "etooooo ochen nravitsja". He also now has an idea to do the same on the home page (index).

1. **Alex fills the block model with the details he wants**, in words or as a sketch over a screenshot: tyre stacks,
   tool carts, cones, hoses, mechanics as silhouettes, light in the neighbouring boxes. Claude places them as rough
   shapes, at the right place, size and light.
2. **Record video plus passes from the same camera** (free):
   - beauty;
   - depth;
   - edges;
   - a "what is what" map (building, asphalt, car, sky, tyres, each in its own colour);
   - car mask;
   - light pass.
3. **AI dresses only the environment**, in the style of home-bg.jpg. Motion, camera and geometry stay ours.
   Paid, via fal, only when Alex says so: start with one 5 s test.
4. **The car with the #5 livery is rendered by us** from the 3D model and composited. Number and logos are never
   given to AI. Ground reflection, shadow, red glow and headlight light are our own layers.

**Blockers:**
- **The livery.** We only have `LOGIN PAGE/porsche_no_lights.png`, a single 3/4 front-left view: white body, blue
  roof and lower band, green #5 plate, AAN on the door. **Alex is looking for the original livery file.**
- **No UVs.** `gt3r.glb` has no UV unwrap (POSITION only). A proper livery needs an unwrap in Blender. A rough
  browser preview can be done by projection.

**The home page (Alex's idea):** the same world in the same "clothes", from another angle and with another
movement: one film, two shots.
- So the clothes match from every angle, they live in the 3D scene as textures and materials (Blender), not as AI
  drawn over each video.
- AI at the end is only a light pass, the same on every shot.
- For the home page: a second camera and its own animation. Nothing is rebuilt.

## Evening, 2026-12-14: what was added to Y Roof

**Props at the open box:**
- tyre stacks (one tyre in a blue warmer, one leaning against the stack);
- a red tool cart;
- a jack;
- a hose on a reel;
- a timing screen;
- a fire extinguisher;
- cones on the lane.

**The box next door** is half open: warm light inside, a car under a cover.

**The building in more detail, after the photo:**
- door rails and drum housing;
- box numbers on the pillars (the AD once warned these echo page 05; Alex has not objected);
- conduit pipes and alarm boxes;
- U-shaped bollards and stripes;
- drain grates;
- canopy ribs and a fascia band;
- a bay line and a tool board inside the box.

**Mechanics with a story (Alex: "they need a story"):**
- they wait inside the closed box;
- when the door is up they walk out (legs swing, the body bobs) to the cart and to the tyres;
- they turn to the car; when it leaves, they follow it with their eyes.

**Puddles:**
- rain rings on the water;
- lightning shows in the puddles from any camera angle (Alex loves the storm in the puddle).

**Known issue:** with the camera close, the headlight beams flash the floor white.

**The livery:**
- Alex is looking for the flat livery layout (a wrap template or 4-view) on Dropbox.
- Search words: livery, wrap template, 4-view, print file, proof, GT3 R / 991. Files: .ai / .eps / .pdf / .psd.
- A flat 4-view can be projected onto the model view by view even without a UV unwrap.
- `porsche_no_lights.png` looks like a 3D render, so a 3D source may exist with whoever made it.
