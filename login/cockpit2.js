/* All Auto Network — Dealer Login, V2 variant K2: COCKPIT 2.
   The camera is bolted to the roll cage. The cage, the seat and the pillar are one rigid body with the camera mount:
   they share a fine idle shiver and a slow rock. The driver sits in his belts on springs of his own, so he answers
   late and settles. The pointer leans the camera a little (parallax: the pillar is nearest, the cage farthest).
   Typing in the form blips the throttle; Login revs it once. Nothing gets brighter, the car never moves off.

   THE SCREEN (Alex, 2026-12-16: "effekt atari screena kak my delali na services 02"): the three layers are drawn in
   WebGL 2 and shown through the old screen of page 02 — rows of uneven height that slip sideways each at its own
   moment, the colour fringes of a misaligned gun (RGB split), a fine line screen, a slow hum bar and a tube that
   bulges a little. Most of the time the picture is nearly clean; every few seconds the signal breaks up for a
   moment, and every keystroke (the engine's blip) disturbs it too. The night grade and the passing street lamps are
   drawn in the same pass. All of it only darkens: no pixel ends brighter than the photograph.

   Fallbacks: without WebGL 2 the DOM layers move as before (ck2.css grade, no screen). Reduced motion: nothing runs;
   the CSS holds the layers still and in focus. */
(function () {
  'use strict';
  var stage = document.querySelector('.ck2');
  if (!stage) return;
  var rig = stage.querySelector('.ck2-rig');
  var back = stage.querySelector('.ck2-back'), driver = stage.querySelector('.ck2-driver'), pillar = stage.querySelector('.ck2-pillar');
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // K2X (k2x_v2.html, html[data-xp]): the expert review's fixes, as a variant. Reduced motion draws ONE still frame of
  // the WebGL scene with the same framing as the moving page, instead of the DOM layers' centred crop
  var XP = document.documentElement.hasAttribute('data-xp'), STILL = REDUCED && XP, stillDrawn = 0;
  var imgs = [back, driver, pillar];
  // REVIEW: ?drv=day / ?drv=night bring back the earlier drivers for comparison (default: Alex's driver 3, 2026-12-16)
  var drv = (location.search.match(/[?&]drv=(day|night)/) || [])[1];
  if (drv) driver.src = 'media/ck2-driver-' + drv + '.webp';
  // REVIEW: ?screen=0 turns the old screen off (grade, lamps and motion stay)
  var SCREEN = !/[?&]screen=0/.test(location.search);
  // ZOOM (Alex, 2026-12-16: "nemnogo zoom out"): the rig used to sit at 1.09 to hide every edge; now 0.9: the photo a little
  // smaller than the screen, its edges sink into the dark perimeter (and the shade on the form side). REVIEW: ?zoom=1.09 (before), ?zoom=0.8
  // REVIEW: ?lift=0 brings back the even dusk on the lower left (lift() in the shader), ?lift=1.6 lifts it more
  var LIFT = (function (m) { return m ? parseFloat(m[1]) : 1; })(location.search.match(/[?&]lift=([\d.]+)/));
  // REVIEW: ?soft=0 keeps the upper right sharp (softAt() in the shader), ?soft=14 blurs it more; default 7 px at 1920
  var SOFT = (function (m) { return m ? parseFloat(m[1]) : 7; })(location.search.match(/[?&]soft=([\d.]+)/));
  // the AAN pillar's blur once the focus has pulled to the driver: 9 px before; Alex, 2026-12-16: "less blur na stojku
  // s nadpis'ju", so the print on it reads. REVIEW: ?pil=9 (before)
  var PIL_BLUR = (function (m) { return m ? parseFloat(m[1]) : 4; })(location.search.match(/[?&]pil=([\d.]+)/));
  // THE PHONE FRAME (Alex, 2026-12-16, a red box drawn on the desktop frame: "ispol'zuj image na vsju dlinu ekrana na
  // telefone, s zatemneniem k nizu"): the photo runs from the very top down behind the form (0.78 of the screen's height:
  // at the full height a phone sees only a quarter of the photo's width, the helmet alone), the slice his box drew,
  // net, face, allautonetwork.com, McFar; its foot sinks into e.css's darkening. ?mzoom=1.03: the full height.
  // REVIEW: ?mzoom=0.45 (the zoomed-out concept D that came before), ?mx= the slice's centre
  // CHOSEN (Alex, 2026-12-17, from three concepts: cabin / driver right / portrait): "0.36", the whole cockpit, the
  // AAN Racing Team pillar on the left, the driver on the right; and "nemnogo svetlee na mob" (MLIGHT below)
  var MZOOM_SET = /[?&]mzoom=/.test(location.search);
  var MSPAN = parseFloat((location.search.match(/[?&]mspan=([\d.]+)/) || [])[1]) || 0.348;   // Alex's iPhone frame in Figma (2026-12-17): the net's yellow tag to the helmet's "allautonetw". REVIEW: ?mspan= the share of the photo's width on screen
  var MZOOM = parseFloat((location.search.match(/[?&]mzoom=([\d.]+)/) || [])[1]) || 0.36;
  var MLIGHT = parseFloat((location.search.match(/[?&]mlight=([\d.]+)/) || [])[1]); if (isNaN(MLIGHT)) MLIGHT = 0.6;   // Alex, 2026-12-17: "svetlee nado, poubav' chto u nas tam nalozheno"   // REVIEW: ?mlight=0 (as dark as the desktop)
  var MTOP = parseFloat((location.search.match(/[?&]mtop=([\d.]+)/) || [])[1]) || 0;
  var MX = parseFloat((location.search.match(/[?&]mx=([\d.]+)/) || [])[1]) || 0.406;
  var ZOOM = parseFloat((location.search.match(/[?&]zoom=([\d.]+)/) || [])[1]) || 0.9;
  var ZOOM_SET = /[?&]zoom=/.test(location.search);

  // THE DRIVER LIVES (Alex, 2026-12-16, two extra frames of driver 3, registered to it): he blinks (only an eye patch
  // of the closed-eyes frame is mixed in, so the regenerated grain elsewhere never shimmers), and while the password
  // is typed he looks down, away from it. The head moves too far to dissolve, so the pose is cut inside a burst of
  // the old screen: the eye sees the signal jump, not the splice. GL only; the DOM fallback keeps driver 3
  var LIVE = !drv;
  var HOLD = /[?&]eyes=shut/.test(location.search);      // REVIEW: ?eyes=shut holds the eyes closed, to check the patch
  var poses = LIVE ? (/[?&]look=1/.test(location.search) ? ['closed', 'down'] : ['closed', 'closed']).map(function (n) { var i = new Image(); i.src = 'media/ck2-driver-3-' + n + '.webp?v=1'; return i; }) : [];
  var focusAt = -1;
  var loaded = Promise.all(imgs.concat(poses).map(function (i) { return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }));
  if (REDUCED && !XP) { loaded.then(function () { stage.classList.add('is-focus'); }); return; }

  // ---------- inputs ----------
  var target = { x: 0, y: 0 }, lean = { x: 0, y: 0 }, lastMove = -1e9;
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    lastMove = performance.now();
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { target.x = 0; target.y = 0; });

  var rev = 0;                        // 0..1, the throttle; decays on its own
  var glitch = 0;                     // 0..1, the signal breaking up
  var body = { x: 0, y: 0, vx: 0, vy: 0 };   // the rigid cage: spring back to rest after a kick
  var seat = { x: 0, y: 0, vx: 0, vy: 0 };   // the driver: follows the body late, on softer springs
  function kick(power) {
    rev = Math.min(1, rev + power);
    glitch = Math.min(1, glitch + power * 1.6);
    body.vx += (Math.random() - 0.5) * 60 * power;
    body.vy += (30 + Math.random() * 30) * power;   // the car squats a little on the throttle
  }
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (!t || (t.id !== 'user' && t.id !== 'password')) return;
    if (e.key.length === 1 || e.key === 'Backspace') kick(0.18);
  });
  // the look away: on the password he drops his eyes; off it he looks up again. Each change is cut in a screen burst
  var pose = 0, poseTimer = 0, poseMix = 0;   // SOFTER (Alex: "ochen' rezko"): the head turns over ~0.8 s, a short focus breath hides the double
  function look(p) {
    clearTimeout(poseTimer);
    poseTimer = setTimeout(function () { if (pose === p) return; glitch = Math.max(glitch, 0.3); pose = p; }, 120);
  }
  // Alex, 2026-12-16: "golovu ne nado dvigat'" - the look-down is off; only the blink stays. ?look=1 brings it back
  if (/[?&]look=1/.test(location.search)) {
    document.addEventListener('focusin', function (e) { if (e.target && e.target.id === 'password') look(1); });
    document.addEventListener('focusout', function (e) { if (e.target && e.target.id === 'password') look(0); });
  }
  // the blink: every 3-7 s, sometimes twice; ~150 ms, the lids close fast and open a little slower
  var blinkAt = performance.now() + 2500, blinkTwice = false;
  function blinkAmt(now) {
    var u = now - blinkAt;
    if (u < 0) return 0;
    if (u < 110) return u / 110;                // SOFTER: ~0.33 s, a real lid speed
    if (u < 160) return 1;
    if (u < 330) return 1 - (u - 160) / 170;
    if (blinkTwice) { blinkTwice = false; blinkAt = now + 160; return 0; }
    blinkAt = now + 3000 + Math.random() * 4000; blinkTwice = Math.random() < 0.22;
    return 0;
  }
  document.addEventListener('le:go', function () { kick(0.9); setTimeout(function () { kick(0.5); }, 260); });

  // ---------- WebGL 2: the layers, the grade, the lamps and the old screen in one pass ----------
  var gl = null, cv = null, prog = null, U = {}, tex = [];
  var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    '#version 300 es',
    'precision highp float;',
    'uniform sampler2D uBack,uDrv,uPil;',
    'uniform vec2 uBox;uniform float uDpr,uCov;uniform vec2 uImg;',
    'uniform vec3 uU,uV;uniform vec2 uT,uRigO;uniform float uF;',        // the rig: basis, translate, origin, perspective
    'uniform vec2 uOffB,uOffD,uOffP;uniform float uScD,uScP;',           // the layers
    'uniform vec3 uBlur;uniform float uSoft;float gXB=0.;',                                                // css px of blur: back, driver, pillar
    'uniform float uTime,uG,uScr,uLampP,uLampA,uRain,uLift,uPort,uMLight;',
    'uniform sampler2D uDrvC,uDrvD;uniform float uBlink,uPose;',
    'out vec4 o;',
    'float h(float n){return fract(sin(n*91.345)*47453.5453);}',
    'vec2 cover(vec2 q){vec2 s=uImg*uCov;return (q-(uBox-s)*.5)/s;}',
    'float lodOf(float px){return log2(max(1.,px/uCov*1.25));}',
    'vec4 tap(sampler2D t,vec2 uv,float px){',
    '  if(px<.35)return textureLod(t,uv,0.);',
    '  float l=lodOf(px);vec2 d=vec2(px*.55)/(uImg*uCov);',
    '  return (textureLod(t,uv+vec2(d.x,d.y),l-1.)+textureLod(t,uv+vec2(-d.x,d.y),l-1.)+textureLod(t,uv+vec2(d.x,-d.y),l-1.)+textureLod(t,uv+vec2(-d.x,-d.y),l-1.))*.25;}',
    // SOFT (Alex, 2026-12-16, drawn on a screenshot: "etu chast' nemnogo zablurit', imenno tak po krivoj"): the upper
    // right, beyond a curve from the top edge over the helmet's crown down to the right edge at about 62 %, goes out
    // of focus; the blur grows from the curve into the corner, so there is no edge to see
    'const vec2 KV[9]=vec2[9](vec2(.47,-.08),vec2(.53,.03),vec2(.58,.15),vec2(.64,.26),vec2(.69,.36),vec2(.77,.49),vec2(.86,.57),vec2(.98,.62),vec2(1.1,.64));',
    'float softAt(vec2 s){',
    '  float x=clamp(s.x,KV[0].x,KV[8].x),yb=-1.;',
    '  for(int i=0;i<8;i++){if(x>=KV[i].x&&x<=KV[i+1].x){yb=mix(KV[i].y,KV[i+1].y,(x-KV[i].x)/(KV[i+1].x-KV[i].x));}}',
    '  if(s.x<KV[0].x)yb=-1.;',
    '  return smoothstep(-.015,.16,yb-s.y)*smoothstep(1.1,1.35,uBox.x/uBox.y);}',   // desktop frames only: the phone shows a band
    'vec4 scene(vec2 Q){',                                               // rgb, and how much light from outside can reach it                                               // Q: css px in the film box, y down
    '  vec3 E=vec3(0.,0.,uF);vec3 S=vec3(Q-uRigO,0.);vec3 n=cross(uU,uV);',
    '  vec3 Tt=vec3(uT,0.);float tt=dot(Tt-E,n)/dot(S-E,n);vec3 X=E+tt*(S-E)-Tt;',
    '  float s2=dot(uU,uU);vec2 p=vec2(dot(X,uU),dot(X,uV))/s2+uRigO;', // back to the rig's own plane
    '  vec2 ub=cover(p-uOffB);vec4 b=tap(uBack,ub,uBlur.x+gXB);',
    '  vec2 qd=(p-uOffD-uBox*.5)/uScD+uBox*.5;vec2 ud=cover(qd);float bd=uBlur.y+gXB+sin(uPose*3.1416)*6.;vec4 d=uPose<.001?tap(uDrv,ud,bd):(uPose>.999?tap(uDrvD,ud,bd):mix(tap(uDrv,ud,bd),tap(uDrvD,ud,bd),uPose));',
    '  if(uBlink>.001&&uPose<.999){vec2 e=(ud*uImg-vec2(945.,338.))/vec2(118.,44.);float mk=1.-smoothstep(.55,1.,length(e));',   // the eyes, in photo px
    '    if(mk>0.)d=mix(d,tap(uDrvC,ud,bd),mk*uBlink*(1.-uPose));}',
    '  vec2 po=uBox*vec2(.7,.5);vec2 qp=(p-uOffP-po)/uScP+po;vec4 pl=tap(uPil,cover(qp),uBlur.z+gXB);',
    '  vec3 c=b.rgb;c=c*(1.-d.a)+d.rgb;c=c*(1.-pl.a)+pl.rgb;',
    '  float m=mix(mix(.3,1.,d.a),.04,pl.a);',                           // the driver takes it, the far cage a little, the pillar is in its own shadow
    '  vec2 ox=max(-ub,ub-1.)*uImg*uCov;float eo=1.-smoothstep(0.,28.,max(ox.x,ox.y));',   // past the photo's edge (a lean at full zoom-out): into the dark, never a smear
    '  return vec4(c*eo,m*eo);}',
    'vec3 grade(vec2 s){',                                                // the night, as ck2.css draws it
    '  vec2 k0=mix(vec2(.62,.42),vec2(.52,.24),uPort),k1=mix(vec2(.62,.36),vec2(.52,.2),uPort);',   // portrait: the light on the helmet, high
    '  float d0=length((s-k0)/vec2(1.10,.95));',
    '  vec3 lo=d0<.55?mix(vec3(60.,68.,100.),vec3(30.,35.,56.),d0/.55):mix(vec3(30.,35.,56.),vec3(10.,12.,20.),clamp((d0-.55)/.45,0.,1.));',
    '  float d1=length((s-k1)/mix(vec2(.34,.46),vec2(.62,.3),uPort));',
    '  vec3 hc=d1<.45?mix(vec3(150.,158.,190.),vec3(92.,100.,136.),d1/.45):vec3(92.,100.,136.);float ha=d1<.45?1.:clamp(1.-(d1-.45)/.55,0.,1.);',
    '  return mix(lo,hc,ha)/255.;}',
    'float lift(vec2 s){',                                               // LIFT (Alex, 2026-12-16: "chastjami vysvetlit' nemnogo"): the dusk eases off
    '  float a=exp(-pow(length((s-vec2(.30,.86))/vec2(.21,.11)),2.));',   // in soft patches on the lower left, never beyond the photo: the arm and glove
    '  float b=exp(-pow(length((s-vec2(.48,.79))/vec2(.09,.12)),2.));',   // under the form, the hand at the wheel,
    '  float d=exp(-pow(length((s-vec2(.12,.60))/vec2(.08,.17)),2.))*.55;', // a little of the cage behind the column
    '  return clamp(max(max(a,b),d)*uLift,0.,1.);}',
    'float dsl(float b){return b<=.25?((16.*b-12.)*b+4.)*b:sqrt(b);}',
    'vec3 soft(vec3 b,vec3 c){return mix(b-(1.-2.*c)*b*(1.-b),b+(2.*c-1.)*(vec3(dsl(b.r),dsl(b.g),dsl(b.b))-b),step(.5,c));}',
    // RAIN ON THE GLASS (Alex, 2026-12-16: the drizzle in the air read false, "nichego ne techet po steklu"). We look
    // through glass, so the rain lives on it: beads land and evaporate, a few heavy drops slip down in jerks with a
    // slight lean and leave a trail of small beads. Each drop is a lens: the scene seen through it is offset/flipped.
    // Ported from the first Cockpit (cockpit.js). g: glass space in units of the box height
    'vec3 h3(float p){vec3 q=fract(vec3(p)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract(vec3((q.x+q.y)*q.z,(q.x+q.z)*q.y,(q.y+q.z)*q.x));}',
    'vec3 beads(vec2 g,float sc,float t,float seed){',
    '  vec2 q=g*sc;vec2 id0=floor(q);vec3 o=vec3(0.);',
    '  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){',
    '    vec2 id=id0+vec2(float(i),float(j));vec2 f=q-id-.5;',
    '    vec3 n=h3(id.x*107.45+id.y*3543.654+seed);',
    '    float r=.1+.26*n.z*n.z;vec2 c=(n.xy-.5)*max(0.,.94-2.*r);',
    '    float life=fract(t*(.035+.05*n.y)+n.x*7.);',
    '    float a=smoothstep(0.,.015,life)*(1.-smoothstep(.55,1.,life))*step(.62,n.z*.7+n.x*.5);',
    '    vec2 d=f-c;d.y*=1.08;float l=length(d)/r;float m=(1.-smoothstep(.82,1.,l))*a;',
    '    if(m>o.z)o=vec3(d/r*m,m);}',
    '  return o;}',
    // THE SLANT (Alex, 2026-12-16, drawn over the helmet: "kapli stekali nemnogo pod naklonom, kak-to tak"): the glass
    // leans, so a runner sets off down and to the left across the top, bends, and falls straight down the lower part
    'float lean(float y){float yc=clamp(y,-.3,.62);return -.42*(yc-yc*yc/1.24);}',
    'void runner(vec2 g,float t,float seed,inout vec3 acc){',
    '  float W=1./11.;vec2 a=g;a.x+=seed*.37;a.x-=lean(g.y);',
    '  float col=floor(a.x/W);vec3 n=h3(col*13.71+seed*91.);',
    '  if(n.x<.45)return;',
    '  float cx=(col+.5+(n.y-.5)*.5)*W;',
    '  float q=t*(.05+.08*n.z)*3.+n.y*9.;float k=12.566;float s=q-sin(q*k)/k*.92;',   // stick and slip
    '  float y=-.3+fract(s/3.)*1.6;',                                     // y down: from above the top to below the foot
    '  float x=cx+sin(y*31.+n.z*6.)*.006+sin(y*13.+n.x*4.)*.004;',
    '  float r=.0055+.005*n.z;',
    '  vec2 d=vec2(a.x-x,g.y-y);d.y*=d.y>0.?.85:1.25;',                    // heavy at the bottom
    '  float l=length(d)/r;float m=1.-smoothstep(.8,1.,l);acc+=vec3(d/r*m,m);',
    '  float above=y-g.y;float lenT=.3+.3*n.y;',                         // the trail it leaves above it
    '  if(above>0.&&above<lenT){float fade=1.-above/lenT;float tw=r*.75;',
    '    float cell=.02;float cy=floor(g.y/cell);vec3 b=h3(cy*17.3+col*3.1+seed);',
    '    if(b.x>.5){vec2 bc=vec2(x+(b.y-.5)*tw*.7,(cy+.5)*cell);float br=r*(.25+.3*b.z)*fade;vec2 bd=vec2(a.x,g.y)-bc;',
    '      float bl=length(bd)/max(br,1e-4);float bm=1.-smoothstep(.75,1.,bl);acc+=vec3(bd/max(br,1e-4)*bm,bm);}}}',
    'vec3 glass(vec2 g,float t){',
    '  vec3 acc=vec3(0.);',
    '  acc+=beads(g,58.,t,1.);acc+=beads(g+3.1,118.,t*1.3,7.)*.8;acc+=beads(g+7.7,36.,t*.7,3.)*.9;',
    '  runner(g,t,1.,acc);runner(g,t*1.07,2.3,acc);runner(g,t*.93,4.1,acc);',
    '  return vec3(acc.xy,clamp(acc.z,0.,1.));}',
    'void main(){',
    '  vec2 f=vec2(gl_FragCoord.x,float(textureSize(uBack,0).y)*0.+uBox.y*uDpr-gl_FragCoord.y)/uDpr;',   // css px, y down
    '  vec2 s=f/uBox;vec2 cc=s-.5;float r2=dot(cc,cc);',
    '  vec2 q=s;',
    '  if(uScr>.5){',
    '    q=.5+cc*(1.+.085*r2);',                                          // the tube bulges a little
    '    float rows=mix(26.,74.,h(floor(q.y*6.)+2.));float r=floor(q.y*rows);',
    '    float t=floor(uTime*.55+h(r)*9.);',
    '    float off=(h(r*1.7+t*.31)-.5)*step(.42,h(r+3.+t*.07));',
    '    float tb=floor(uTime*24.);float burst=(h(r*3.1+tb)-.5)*step(.55,h(r+tb*.13));',
    '    q.x+=off*.0042+burst*uG*.08+sin(q.y*190.+uTime*7.)*.0007;',                 // STRONGER (Alex: "atari efekt usilim"): the rows always drift a little, and the picture wobbles                                    // always a hair; a real slip when it breaks up
    '    q.y+=(h(tb)-.5)*uG*.012;',                                        // the vertical hold catches
    '  }',
    '  vec2 Q=q*uBox;',
    '  vec3 gw=vec3(0.);if(uRain>.5){gw=glass(Q/uBox.y,uTime);Q-=gw.xy*gw.z*.026*uBox.y;}',   // through a drop: the lens image
    '  float sp=(uScr>.5?(2.4+uG*9.):0.);',                               // the colour guns out of register, css px
    '  vec3 c;',
    '  gXB=softAt(s)*uSoft;',
    '  vec4 g4=scene(Q);',
    '  if(sp>0.){c=vec3(scene(Q+vec2(sp,0.)).r,g4.g,scene(Q-vec2(sp,0.)).b);}else{c=g4.rgb;}',
    '  vec3 orig=c;float lf=lift(s);c*=mix(mix(grade(s),vec3(.62,.66,.78),lf*.55),vec3(1.),uPort*uMLight);',   // phone: the dusk eased, never past the photo
    '  if(uRain>.5){float nl=length(gw.xy);vec2 nn=gw.xy/max(nl,1e-4);',
    '    c*=1.-smoothstep(.7,1.,nl)*gw.z*.6;',                              // the dark rim of a drop
    '    c+=vec3(.55,.62,.75)*pow(max(dot(nn,normalize(vec2(-.5,-.85))),0.),12.)*smoothstep(.45,.85,nl)*gw.z*.16;}',   // a small cold glint on its shoulder
    '  float ev=min(min(s.x,1.-s.x)*uBox.x/uBox.y,min(s.y,1.-s.y));c*=mix(mix(.28,1.,smoothstep(0.,.3,ev)),1.,max(lf*.5,uPort*uMLight));',   // the perimeter sinks into the dark (Alex, 2026-12-16)
    // (the passing light from outside was tried twice, as a flat band and as window light with frame shadows; Alex,
    // 2026-12-16: both off, "ubiraj". No light moves over the scene now)
    '  if(uScr>.5){',
    '    float ln=fract(f.y/4.);c*=mix(.72+.28*smoothstep(0.,.35,ln)*smoothstep(1.,.65,ln),1.,uPort*uMLight*.6);',   // a deep line screen (shallower on the phone)
    '    float tri=mod(floor(f.x),3.);c*=mix(vec3(1.),vec3(tri==0.?1.:.72,tri==1.?1.:.72,tri==2.?1.:.72),.35*(1.-uPort*uMLight*.6));',   // the shadow mask of the tube
    '    c*=.965+.035*h(floor(uTime*30.));',                               // a faint flicker (darker only)
    '    float bar=fract(uTime*.07);c*=1.-.14*exp(-pow((s.y-(bar*1.4-.2))/.08,2.));',   // the hum bar rolling down
    '    c*=1.-.55*r2*r2*4.*(1.-uPort*uMLight*.7);',                                            // the corners of the tube
    '  }',
    '  o=vec4(c,1.);}'
  ].join('\n');

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function initGL() {
    cv = document.createElement('canvas');
    cv.className = 'ck2-gl';
    try { gl = cv.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
    if (!gl) return false;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (e) { console.warn('cockpit2: screen off', e); gl = null; return false; }
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['uBack', 'uDrv', 'uPil', 'uBox', 'uDpr', 'uCov', 'uImg', 'uU', 'uV', 'uT', 'uRigO', 'uF', 'uOffB', 'uOffD', 'uOffP', 'uScD', 'uScP',
      'uBlur', 'uSoft', 'uPort', 'uMLight', 'uTime', 'uG', 'uScr', 'uLift', 'uLampP', 'uLampA', 'uRain', 'uDrvC', 'uDrvD', 'uBlink', 'uPose'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    imgs.concat(LIVE ? poses : [driver, driver]).forEach(function (im, i) {
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      tex.push(t);
    });
    gl.uniform1i(U.uBack, 0); gl.uniform1i(U.uDrv, 1); gl.uniform1i(U.uPil, 2); gl.uniform1i(U.uDrvC, 3); gl.uniform1i(U.uDrvD, 4);
    gl.uniform2f(U.uImg, back.naturalWidth || 1672, back.naturalHeight || 941);
    gl.uniform1f(U.uF, 1500);
    gl.uniform1f(U.uScr, SCREEN ? 1 : 0);
    gl.uniform1f(U.uLift, LIFT);
    gl.uniform1f(U.uRain, /[?&]rain=0/.test(location.search) ? 0 : 1);     // REVIEW: ?rain=0 dries the glass
    stage.insertBefore(cv, stage.querySelector('.le-grain'));
    stage.classList.add('has-gl');
    size();
    return true;
  }
  var box = { w: 1, h: 1 }, dpr = 1;
  function size() {
    if (!gl) return;
    var r = stage.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    box.w = Math.max(2, r.width); box.h = Math.max(2, r.height);
    cv.width = Math.round(box.w * dpr); cv.height = Math.round(box.h * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.uBox, box.w, box.h); gl.uniform1f(U.uDpr, cv.height / box.h);
    gl.uniform1f(U.uCov, Math.max(box.w / (back.naturalWidth || 1672), box.h / (back.naturalHeight || 941)));
  }
  window.addEventListener('resize', size);
  // where the first field stands on the screen (page top, so scrolling does not move the photo); read after layout
  var FIELD_TOP = 0;
  function fieldTop() { var f = document.getElementById('user'); FIELD_TOP = f ? f.getBoundingClientRect().top + (window.scrollY || 0) : 0; }
  window.addEventListener('resize', fieldTop); window.addEventListener('load', fieldTop);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fieldTop);
  setTimeout(fieldTop, 0);

  // the lamps, as the CSS keyframes in ck2.css: 13 s, two passes (long, short), 1.8 s after the focus pull
  function lamp(tt) {
    if (tt < 0) return [1, 0];
    var u = (tt % 13) / 13;
    function pass(a, b, inA, outA, peak) {
      var k = (u - a) / (b - a), op;
      if (u < inA) op = peak * (u - a) / (inA - a); else if (u < outA) op = peak; else op = peak * (1 - (u - outA) / (b - outA));
      return [1 - k, op];
    }
    if (u <= 0.27) return pass(0, 0.27, 0.04, 0.22, 0.8);
    if (u >= 0.52 && u <= 0.68) return pass(0.52, 0.68, 0.55, 0.65, 0.6);
    return [1, 0];
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

  // ---------- the loop ----------
  var last = performance.now(), t0 = last, nextBurst = last + 3000;
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var t = (now - t0) / 1000;
    if (STILL) { dt = 0; t = 0; glitch = 0; rev = 0; nextBurst = Infinity; lastMove = now; target.x = target.y = 0; lean.x = lean.y = 0; if (focusAt >= 0) focusAt = now - 5000; }
    var w = innerWidth, k = w / 1920;          // amplitudes are set for a 1920 screen

    // pointer lean, eased. With no pointer for 2.5 s (or on a touch screen) the camera drifts on its own, slowly
    var tx = target.x, ty = target.y;
    if (now - lastMove > 2500) { tx = Math.sin(t * 0.33) * 0.38 + Math.sin(t * 0.71) * 0.1; ty = Math.sin(t * 0.24 + 1.1) * 0.28; }
    var e1 = 1 - Math.exp(-dt * 3.0);
    lean.x += (tx - lean.x) * e1; lean.y += (ty - lean.y) * e1;

    // throttle decay; the signal settles fast, and breaks up on its own every 4-9 s
    rev *= Math.exp(-dt * 3.2);
    glitch *= Math.exp(-dt * 9);
    if (now > nextBurst) { glitch = Math.max(glitch, 0.55 + Math.random() * 0.45); nextBurst = now + 2500 + Math.random() * 3500; }

    // rigid body: idle shiver (two firing frequencies), a slow rock, and the kick spring
    var amp = (0.45 + rev * 2.4) * k;
    var shx = amp * (Math.sin(t * 71.0) * 0.6 + Math.sin(t * 107.4 + 1.3) * 0.4);
    var shy = amp * (Math.sin(t * 83.7 + 0.7) * 0.6 + Math.sin(t * 131.9 + 2.1) * 0.4);
    var rockY = (Math.sin(t * 2.31) * 0.9 + Math.sin(t * 3.83 + 2.0) * 0.5) * k;
    var rockR = Math.sin(t * 1.77 + 0.4) * 0.05 + Math.sin(t * 2.9) * 0.025;
    body.vx += (-140 * body.x - 11 * body.vx) * dt; body.vy += (-140 * body.y - 11 * body.vy) * dt;
    body.x += body.vx * dt; body.y += body.vy * dt;
    var bx = body.x * k + shx, by = body.y * k + shy + rockY;

    // the driver: a softer spring towards the body, so he arrives late and overshoots a touch; and breathes
    seat.vx += (55 * (bx - seat.x) - 6.5 * seat.vx) * dt; seat.vy += (55 * (by - seat.y) - 6.5 * seat.vy) * dt;
    seat.x += seat.vx * dt; seat.y += seat.vy * dt;
    var breath = Math.sin(t * 1.45) * 1.1 * k;

    // parallax depths (px at 1920 for a full lean) and a perspective turn of the whole rig. Alex, 2026-12-16: the
    // aggressive version (P 34, 2.6 deg) was too much, "poubav', ne ubiraj": about half of it
    var P = 24 * k;
    var lx = -lean.x, ly = -lean.y;
    var ob = [lx * P * 0.38, ly * P * 0.26];
    var od = [lx * P * 1.0 + seat.x - bx, ly * P * 0.6 + seat.y - by + breath], sd = 1 + Math.abs(lean.x) * 0.009;
    var op = [lx * P * 2.8, ly * P * 1.5], sp = 1.12;
    var ay = lean.x * 1.3, ax = -lean.y * 0.9, az = rockR + lean.x * 0.25, rs = ZOOM;
    // a wide desktop (past 16:9) fits the photo by its WIDTH, so the zoom-out opened dark bands at both sides with a
    // visible edge (Alex, 2026-12-21: "s dvuh storon vizhu obrez"): the photo is never narrower than the screen
    if (!ZOOM_SET) rs = Math.max(rs, box.w / (1672 * Math.max(box.w / 1672, box.h / 941)));
    // THE PHONE (portrait): the photo fills the height, a touch over-scanned (a zoom-out would open dark bands above and
    // below), the helmet is brought to the middle and lifted into the upper half, above the form; no lift patches there
    var PORT = box.w < box.h * 0.9;
    // Alex, 2026-12-16 (on his phone): "nado bolee zoomed out na mobile". So the photo is no longer stretched to the
    // screen's height: it stands at MZOOM of that, from just under the header, the helmet near the middle, and its
    // edges sink into the dark (the lower edge into the shade behind the form). REVIEW: ?mzoom=1.04 (the first phone pass); 0.45 chosen by Alex from four concepts
    if (PORT) {
      // the frame is set by WIDTH (Alex, 2026-12-17, a screenshot of the frame he wants: "chto-to ne to s razmerami photo,
      // ja hochu na telefone tak"): every phone shows the same slice of the photo across its width, MSPAN of the photo
      // centred on MX (the pillar's lettering on the left, the helmet's allautonetwork on the right), from the top down
      rs = MZOOM_SET ? MZOOM : box.w / (MSPAN * 1672 * box.h / 941);
      var cov = box.h / 941, pw = 1672 * cov * rs, ph = box.h * rs;                 // the photo on screen, css px
      var pcx = box.w * 0.6 + (box.w * 0.5 - box.w * 0.6) * rs, pcy = box.h * 0.55 + (box.h * 0.5 - box.h * 0.55) * rs;   // its centre after the rig's scale
      bx += box.w * 0.5 - (pcx + (MX - 0.5) * pw);                                     // the frame's centre (x of the photo) to the middle
      if (rs >= 1) {                                                                   // full height: centred, the over-scan shared
        var top1 = box.h * 0.5 - ph / 2;
        if (XP && FIELD_TOP > 0) top1 = Math.min(top1, FIELD_TOP - 10 - 0.465 * ph);   // K2X: the chin's clamp on this path too (iPhone SE)
        by += top1 - (pcy - ph / 2);
      }
      else {
        // Alex, 2026-12-17 ("podnimi do sih por", a crop of the helmet's chin over the User Name field): the photo rises
        // just enough that the chin's "allautonetwork" (its foot at 0.465 of the photo's height) stays 10 px above the
        // first field; it never moves down
        var top = MTOP * box.h;
        if (FIELD_TOP > 0) top = Math.min(top, FIELD_TOP - 10 - 0.465 * ph);
        by += top - (pcy - ph / 2);
      }
    }

    if (gl) {
      // the rig's basis: rotateY(ay) rotateX(ax) rotate(az) scale(rs), as CSS composes them
      var d2r = Math.PI / 180, cy = Math.cos(ay * d2r), sy = Math.sin(ay * d2r), cx = Math.cos(ax * d2r), sx = Math.sin(ax * d2r), cz = Math.cos(az * d2r), sz = Math.sin(az * d2r);
      function rot(v) {           // Rz, then Rx, then Ry (CSS y-down, z towards the viewer)
        var x = v[0] * cz - v[1] * sz, y = v[0] * sz + v[1] * cz, z = 0;
        var y2 = y * cx - z * sx, z2 = y * sx + z * cx; y = y2; z = z2;
        var x2 = x * cy + z * sy; z2 = -x * sy + z * cy; x = x2; z = z2;
        return [x * rs, y * rs, z * rs];
      }
      var uu = rot([1, 0]), vv = rot([0, 1]);
      gl.uniform3f(U.uU, uu[0], uu[1], uu[2]); gl.uniform3f(U.uV, vv[0], vv[1], vv[2]);
      gl.uniform2f(U.uT, bx, by); gl.uniform2f(U.uRigO, box.w * 0.6, box.h * 0.55);
      gl.uniform2f(U.uOffB, ob[0], ob[1]); gl.uniform2f(U.uOffD, od[0], od[1]); gl.uniform2f(U.uOffP, op[0], op[1]);
      gl.uniform1f(U.uScD, sd); gl.uniform1f(U.uScP, sp);
      gl.uniform1f(U.uLift, PORT ? 0 : LIFT); gl.uniform1f(U.uPort, PORT ? 1 : 0); gl.uniform1f(U.uMLight, MLIGHT);
      // the focus pull: pillar sharp -> driver sharp, 1.1 s (driver 0.12 s later), as in ck2.css
      var fp = focusAt < 0 ? 0 : ease((now - focusAt) / 1100), fd = focusAt < 0 ? 0 : ease((now - focusAt - 120) / 1100);
      var bw = k * 1.0;
      gl.uniform3f(U.uBlur, (5 + (1.2 - 5) * fp) * bw, (7 * (1 - fd)) * bw, (PIL_BLUR * fp) * bw);
      gl.uniform1f(U.uSoft, SOFT * bw);
      var lp = lamp(focusAt < 0 ? -1 : (now - focusAt) / 1000 - 1.8);
      gl.uniform1f(U.uLampP, lp[0]); gl.uniform1f(U.uLampA, lp[1]);
      gl.uniform1f(U.uTime, t); gl.uniform1f(U.uG, Math.min(1, glitch));
      poseMix += ((LIVE ? pose : 0) - poseMix) * (1 - Math.exp(-dt * 4.5)); if (Math.abs(poseMix - pose) < 0.002) poseMix = pose;
      var bk = LIVE && poseMix < 0.5 ? (HOLD ? 1 : blinkAmt(now)) : 0; bk = bk * bk * (3 - 2 * bk);
      gl.uniform1f(U.uBlink, STILL ? 0 : bk); var pm = Math.max(0, Math.min(1, (poseMix - 0.3) / 0.4)); pm = pm * pm * (3 - 2 * pm);
      gl.uniform1f(U.uPose, pm);   // the double lives ~0.2 s
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (STILL) stillDrawn++;
    } else {
      back.style.transform = 'translate3d(' + ob[0].toFixed(2) + 'px,' + ob[1].toFixed(2) + 'px,0)';
      driver.style.transform = 'translate3d(' + od[0].toFixed(2) + 'px,' + od[1].toFixed(2) + 'px,0) scale(' + sd.toFixed(4) + ')';
      pillar.style.transform = 'translate3d(' + op[0].toFixed(2) + 'px,' + op[1].toFixed(2) + 'px,0) scale(' + sp + ')';
      rig.style.transform = 'perspective(1500px) translate3d(' + bx.toFixed(2) + 'px,' + by.toFixed(2) + 'px,0) rotateY(' + ay.toFixed(3) + 'deg) rotateX(' + ax.toFixed(3) + 'deg) rotate(' + az.toFixed(3) + 'deg) scale(' + rs + ')';
    }
    if (!STILL || stillDrawn < 3) requestAnimationFrame(frame);      // the still frame stops once it is drawn
  }
  if (STILL) addEventListener('resize', function () { if (stillDrawn >= 3) { stillDrawn = 0; requestAnimationFrame(frame); } });

  // the focus pull starts once the three layers are decoded, so it is never seen half-loaded
  loaded.then(function () {
    initGL();
    requestAnimationFrame(function (now) { focusAt = now; stage.classList.add('is-focus'); });
  });
  requestAnimationFrame(frame);
})();
