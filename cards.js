/* HCD-545 Demo Cards — Emergency (demo) + From slides (Lec1–6) */
window.FLASHCARDS = [
  /* ========== EMERGENCY: S1 Integrate VR Platforms ========== */
  {
    id: "s1-webxr",
    track: "emergency",
    deck: "S1",
    front: "What is WebXR?",
    back: "SIMPLE: WebXR lets a web page run VR or AR in the browser. You do not install a native app.\n\nSAY: WebXR is a browser API. It runs in a web page with no native app. One page works on phone and laptop, and on a headset if VR is supported.\n\nWHY: Headset only for full immersive VR; phone can work without one."
  },
  {
    id: "s1-webxr-headset",
    track: "emergency",
    deck: "S1",
    front: "Do you need a headset for WebXR?",
    back: "SIMPLE: Only for full immersive VR. On a phone you can use WebXR without a headset.\n\nSAY: For immersive VR, yes a headset. For phone mono or stereo, no."
  },
  {
    id: "s1-issession",
    track: "emergency",
    deck: "S1",
    front: "Why use isSessionSupported — not userAgent?",
    back: "SIMPLE: Ask the browser if VR really works on this device. Do not guess from the browser name (userAgent).\n\nSAY: Use isSessionSupported before showing Enter VR. Do not trust userAgent.\n\nWHY: Capability check is safer than sniffing."
  },
  {
    id: "s1-dof",
    track: "emergency",
    deck: "S1",
    front: "3DoF vs 6DoF — what’s the difference?",
    back: "SIMPLE: 3DoF = look around only (turn your head). 6DoF = also move in space (lean, duck, step).\n\nSAY: 3DoF is rotation only. 6DoF adds position — lean and move.\n\nWHY: 6DoF needs positional tracking."
  },
  {
    id: "s1-insideout",
    track: "emergency",
    deck: "S1",
    front: "What is inside-out tracking?",
    back: "SIMPLE: Cameras on the headset watch the room. You do not need base stations on the walls.\n\nSAY: Inside-out tracking uses headset cameras — no base stations.\n\nWHY: Most Quest and phone AR use this."
  },
  {
    id: "s1-controller-fallback",
    track: "emergency",
    deck: "S1",
    front: "Controller leaves view — what happens / what’s the fallback?",
    back: "SIMPLE: If cameras cannot see the controller, pose tracking fails. Switch to the next input so the user can still select.\n\nSAY: When the controller is out of view, fall back: hands → gaze → pointer."
  },
  {
    id: "s1-stereo",
    track: "emergency",
    deck: "S1",
    front: "What is stereo rendering and why do we need it?",
    back: "SIMPLE: Stereo means a slightly different picture for each eye. That makes depth feel real.\n\nSAY: Stereo draws one image per eye so the scene has depth.\n\nWHY: Without it, headset VR looks flat."
  },
  {
    id: "s1-ipd",
    track: "emergency",
    deck: "S1",
    front: "What is IPD, and what’s a typical range?",
    back: "SIMPLE: IPD is the distance between your eyes (interpupillary distance). Adults are often about 55–70 mm.\n\nSAY: IPD is eye spacing — about 55–70 mm. Wrong IPD feels blurry or tiring."
  },
  {
    id: "s1-lenses",
    track: "emergency",
    deck: "S1",
    front: "Why do VR headsets need lenses?",
    back: "SIMPLE: The screens sit very close to your eyes. Lenses make the image look sharp and wide.\n\nSAY: Lenses focus the near screen so you see a clear, wide view."
  },
  {
    id: "s1-framebudget",
    track: "emergency",
    deck: "S1",
    front: "What’s the frame budget at 72 Hz and at 60 Hz?",
    back: "SIMPLE: Frame budget = time to draw one frame. Faster refresh means less time per frame.\n\nSAY: 72 Hz ≈ 13.9 ms per frame. 60 Hz ≈ 16.7 ms. Miss it → stutter."
  },
  {
    id: "s1-lateframe",
    track: "emergency",
    deck: "S1",
    front: "What does a late frame look or feel like?",
    back: "SIMPLE: The world lags or shakes when you turn your head. It feels wrong right away.\n\nSAY: Late frames feel like judder or lag — and can make people sick faster."
  },
  {
    id: "s1-openxr",
    track: "emergency",
    deck: "S1",
    front: "What is OpenXR and why mention it?",
    back: "SIMPLE: OpenXR is a native API so one app can target many headsets. On the web we use WebXR instead.\n\nSAY: OpenXR is for native apps across headsets. On the web we use WebXR."
  },
  {
    id: "s1-inputorder",
    track: "emergency",
    deck: "S1",
    front: "What’s the preferred input order?",
    back: "SIMPLE: Use the best input you have first. Then fall back to simpler ones.\n\nSAY: Preferred order: controller → hands → gaze → pointer."
  },

  /* ========== EMERGENCY: S2 Design 3D UIs ========== */
  {
    id: "s2-dwell",
    track: "emergency",
    deck: "S2",
    front: "What is a gaze dwell timer?",
    back: "SIMPLE: Look at a target for a short time (about 1–1.5 s). Then it selects — like a click without a button.\n\nSAY: Dwell selects after you keep looking for about 1–1.5 seconds.\n\nWHY: Used when you only have head gaze."
  },
  {
    id: "s2-rearm",
    track: "emergency",
    deck: "S2",
    front: "What does reset / re-arm mean for gaze?",
    back: "SIMPLE: After a select, gaze waits until you look away. Then it can select again.\n\nSAY: After select, re-arm only when the user looks away — stops double clicks."
  },
  {
    id: "s2-midas",
    track: "emergency",
    deck: "S2",
    front: "What is the Midas touch problem — and the fix?",
    back: "SIMPLE: Everything you look at gets selected by accident. That is the Midas touch problem.\n\nSAY: Fix with dwell delay, re-arm after select, clear feedback, and safe zones."
  },
  {
    id: "s2-fitts",
    track: "emergency",
    deck: "S2",
    front: "What does Fitts’s law say for VR targets?",
    back: "SIMPLE: Far or small targets are harder and slower to hit. Big and near targets are easier.\n\nSAY: Fitts: bigger and closer targets are faster to hit. Make VR targets large enough."
  },
  {
    id: "s2-targetsize",
    track: "emergency",
    deck: "S2",
    front: "Target size for A1 — what’s the rule?",
    back: "SIMPLE: Measure how big a target looks (degrees), not only meters. Bigger looking targets are easier for gaze.\n\nSAY: A1 targets should be at least about 3° so gaze works on phone and headset."
  },
  {
    id: "s2-a11y",
    track: "emergency",
    deck: "S2",
    front: "Name VR accessibility levers you should mention.",
    back: "SIMPLE: Make VR easier for more people — big targets, adjustable speed, clear contrast, captions, and a place to pause.\n\nSAY: Size, speed, contrast, captions, and a safe harbor / pause."
  },
  {
    id: "s2-bowman",
    track: "emergency",
    deck: "S2",
    front: "What are Bowman’s five interaction tasks?",
    back: "SIMPLE: Five main jobs people do in 3D / VR interfaces (Bowman’s list).\n\nSAY: Selection, manipulation, travel, wayfinding, and system control."
  },
  {
    id: "s2-norman",
    track: "emergency",
    deck: "S2",
    front: "Norman: affordance, signifier, feedback, constraint — one line each?",
    back: "SIMPLE: Four Norman words: what you can do, how you know, what happened, and what is blocked.\n\nSAY: Affordance = possible actions. Signifier = cues. Feedback = confirm. Constraint = limit mistakes."
  },
  {
    id: "s2-poke-ray",
    track: "emergency",
    deck: "S2",
    front: "Poke/grab vs ray — when, and where put menus?",
    back: "SIMPLE: Touch near objects with poke or grab. Point at far UI with a ray. Put menus where arms can reach.\n\nSAY: Poke/grab within reach; ray for far UI. Keep menus at mid distance — not in the far sky."
  },

  /* ========== EMERGENCY: S3 Immersive Environments ========== */
  {
    id: "s3-immersion-presence",
    track: "emergency",
    deck: "S3",
    front: "Immersion vs presence?",
    back: "SIMPLE: Immersion is the tech wrap (stereo, tracking, FOV). Presence is the feeling of “being there.”\n\nSAY: Immersion is what the system gives. Presence is what the user feels."
  },
  {
    id: "s3-consistency",
    track: "emergency",
    deck: "S3",
    front: "Why does consistency beat realism?",
    back: "SIMPLE: A simple world with clear rules feels better than “almost real” with broken rules.\n\nSAY: Consistency beats realism — same rules for scale, light, and interaction."
  },
  {
    id: "s3-illusions",
    track: "emergency",
    deck: "S3",
    front: "Place illusion vs plausibility illusion?",
    back: "SIMPLE: Place illusion = you feel you are in a place. Plausibility = events there feel believable.\n\nSAY: Place = “I’m here.” Plausibility = “this could be real.” Both help presence."
  },
  {
    id: "s3-scale-light-sound",
    track: "emergency",
    deck: "S3",
    front: "Why mention scale, lighting, shadows, and sound?",
    back: "SIMPLE: Right size, light/shadows, and sound help the world feel real and solid.\n\nSAY: Scale, lighting, shadows, and spatial sound sell the place illusion."
  },
  {
    id: "s3-cybersickness",
    track: "emergency",
    deck: "S3",
    front: "Cybersickness — comfort tools to name?",
    back: "SIMPLE: Comfort tools reduce sickness when eyes see motion but the body does not feel it.\n\nSAY: Name vignette, snap turn, teleport, reduced motion, and steady frame rate."
  },
  {
    id: "s3-fps",
    track: "emergency",
    deck: "S3",
    front: "Average FPS vs 1% low — why both matter?",
    back: "SIMPLE: Average FPS can look fine while rare spikes still hitch. 1% low shows those worst frames.\n\nSAY: Report average FPS and 1% low — smooth lows matter more than a high average."
  },

  /* ========== EMERGENCY: My A1 ========== */
  {
    id: "a1-task",
    track: "emergency",
    deck: "A1",
    front: "What’s the A1 size-check task flow?",
    back: "SIMPLE: The user looks through real spacecraft sizes from small to big, then finishes.\n\nSAY: Start → Ingenuity (0.49 m) → Hubble (13.2 m) → Webb sunshield (21.2×14.2 m) → Done."
  },
  {
    id: "a1-url",
    track: "emergency",
    deck: "A1",
    front: "What’s the live A1 URL?",
    back: "SIMPLE: Open this link for the live demo in a browser or phone.\n\nSAY: https://phyo991.github.io/hcd545-webxr/a1/"
  },
  {
    id: "a1-files",
    track: "emergency",
    deck: "A1",
    front: "Which project files should you be able to name?",
    back: "SIMPLE: Know which file does which job so you can answer quick demo questions.\n\nSAY: my-interaction.js (go flow), adapt.js (phone budget), gaze.js (dwell/rearm), input.js (input chain), main.js (Enter VR after isSessionSupported)."
  },
  {
    id: "a1-phone",
    track: "emergency",
    deck: "A1",
    front: "Phone performance claim for the demo?",
    back: "SIMPLE: On phone, aim for at least 30 fps stereo. Say the number you measured if asked.\n\nSAY: Target ≥30 fps stereo on phone; I measured about ~60 fps on Android."
  },
  {
    id: "a1-headset",
    track: "emergency",
    deck: "A1",
    front: "What if they ask about headset testing?",
    back: "SIMPLE: Be honest if you did not test on a headset. Do not invent a result.\n\nSAY: Not tested on headset yet — do not invent a Quest result."
  },
  {
    id: "a1-2min",
    track: "emergency",
    deck: "A1",
    front: "2-minute change ideas if they ask “what next?”",
    back: "SIMPLE: Offer a small, safe next step that shows you know the interaction loop.\n\nSAY: Tune the dwell default time, or add another size-check target."
  },
  {
    id: "a1-credits",
    track: "emergency",
    deck: "A1",
    front: "Credits / data sourcing for A1?",
    back: "SIMPLE: Say where the 3D models came from and that they are hosted by you.\n\nSAY: NASA models, self-hosted GLB files, no live API."
  },

  /* ========== SLIDES: Lec1 Introduction to XR and VR ========== */
  {
    id: "lec1-webxr",
    track: "slides",
    deck: "Lec1",
    front: "What is WebXR?",
    back: "WebXR is a browser API. It runs in a web page with no native app. One page works on phone and laptop, and on a headset if VR is supported.\n\nFor immersive VR, yes a headset. For phone mono or stereo, no."
  },
  {
    id: "lec1-key",
    track: "slides",
    deck: "Lec1",
    front: "From the lecture: continuum, presence, a VR loop — say the three headlines.",
    back: "XR family: AR, MR and VR are points on one continuum. XR is the umbrella term.\nImmersion is what the system provides. Presence is what the user feels.\nA VR system is a loop: tracking → application → rendering → display."
  },
  {
    id: "lec1-xr-family",
    track: "slides",
    deck: "Lec1",
    front: "XR vs AR vs MR vs VR — slide wording?",
    back: "XR is the umbrella term — not a fourth technology.\nAR adds virtual things to the real world.\nMR blends real and virtual so they interact.\nVR: the whole scene is virtual."
  },
  {
    id: "lec1-continuum",
    track: "slides",
    deck: "Lec1",
    front: "How can one headset slide along the continuum?",
    back: "Quest 3 is a VR headset with colour passthrough.\nSoftware can show the real room, passthrough + virtual objects (MR), or a fully virtual scene (VR).\nSame hardware; different points on the continuum."
  },
  {
    id: "lec1-immersion-presence",
    track: "slides",
    deck: "Lec1",
    front: "Immersion is not presence — instructor wording?",
    back: "Immersion: a property of the technology — field of view, tracking, resolution, audio. Objective.\nPresence: a property of the user — the feeling of being there while the body is elsewhere."
  },
  {
    id: "lec1-presence-factors",
    track: "slides",
    deck: "Lec1",
    front: "Factors that influence presence (four from the slide)?",
    back: "Vividness — detailed sensory input.\nInteractivity — the environment responds to your actions.\nA virtual body — a visible body or avatar.\nConsistency — consistent sensory cues."
  },
  {
    id: "lec1-vr-loop",
    track: "slides",
    deck: "Lec1",
    front: "What are the four stages of the VR loop?",
    back: "Tracking → Application → Rendering → Display.\nExample: viewer pose / phone orientation → your animation loop → WebGLRenderer → headset compositor or phone screen."
  },
  {
    id: "lec1-issession",
    track: "slides",
    deck: "Lec1",
    front: "await navigator.xr?.isSessionSupported('immersive-vr') — true, false, undefined?",
    back: "true: the browser reports VR support (the emulator, a headset).\nfalse: WebXR, but no VR device (a laptop alone).\nundefined: no WebXR at all (iPhone)."
  },
  {
    id: "lec1-emulator",
    track: "slides",
    deck: "Lec1",
    front: "What the emulator cannot show?",
    back: "Real tracking — mouse input stands in for head movement.\nComfort — test comfort on the target headset.\nLens optics — lenses and field of view are not reproduced.\nTrue latency — laptop timing is not headset timing."
  },
  {
    id: "lec1-exit-presence",
    track: "slides",
    deck: "Lec1",
    front: "Exit Q: Two users wear the same headset. One felt on the ledge, the other saw a game. Immersion or presence? Explain.",
    back: "Presence.\nSame headset → same immersion (a property of the technology).\nThe difference is what each user felt — presence (a property of the user)."
  },
  {
    id: "lec1-exit-aip",
    track: "slides",
    deck: "Lec1",
    front: "Exit Q: Your phone shows a 3D room that follows your head turns. Which AIP axis is lowest, and what one feature would raise it?",
    back: "Interaction is lowest — you can look, not really act on the world.\nRaise it with selection / manipulation: gaze dwell, tap, or controllers.\n(AIP = Autonomy, Interaction, Presence — Zeltzer’s AIP cube.)"
  },

  /* ========== SLIDES: Lec2 Perception Principles for VR ========== */
  {
    id: "lec2-key",
    track: "slides",
    deck: "Lec2",
    front: "Week 2 headlines — depth, VAC, frame budget, cybersickness?",
    back: "Depth: monocular + binocular cues; stereo is strongest up close.\nVAC: vergence-accommodation conflict tires the eyes.\nFrame budget = 1000 ms ÷ refresh rate — stay inside it.\nSensory conflict: eyes see motion, inner ear feels none — snap, teleport, vignette."
  },
  {
    id: "lec2-depth",
    track: "slides",
    deck: "Lec2",
    front: "Depth cues — monocular vs binocular (slide list)?",
    back: "Monocular (one eye): pictorial — relative size, perspective, occlusion, texture, shading, haze; motion parallax; accommodation.\nBinocular (two eyes): disparity; vergence.\nA headset with head tracking adds / strengthens parallax and stereo."
  },
  {
    id: "lec2-parallax",
    track: "slides",
    deck: "Lec2",
    front: "Motion parallax — why does it need head position (6DoF)?",
    back: "Near things move across the view faster than far ones when the head moves.\nPhone 3DoF: orientation only — turning barely moves the viewpoint.\n6DoF: position tracked — leaning gives real motion parallax."
  },
  {
    id: "lec2-ipd",
    track: "slides",
    deck: "Lec2",
    front: "If rendered IPD is larger than yours, how does the world look?",
    back: "Rendered IPD larger than yours → the world looks smaller.\nRendered IPD smaller than yours → the world looks larger.\nIPD about 64 mm on the slide; adults roughly 55–70 mm."
  },
  {
    id: "lec2-vac",
    track: "slides",
    deck: "Lec2",
    front: "What is the vergence-accommodation conflict (VAC)?",
    back: "Real world: eyes aim and focus at the same distance — both agree.\nVR headset: eyes aim (vergence) at a near virtual object, but focus (accommodate) on the screen image at about 1 m.\nThe distances disagree — VAC."
  },
  {
    id: "lec2-vac-design",
    track: "slides",
    deck: "Lec2",
    front: "Designing around the VAC — three slide rules?",
    back: "UI at 1 to 3 m — menus and text where focus and aim are close, not near the face.\nShort near views — avoid long reading closer than about 0.5 m.\nSlow changes in depth — avoid fast near-to-far changes.\nMost consumer headsets have one fixed focus."
  },
  {
    id: "lec2-mtp-budget",
    track: "slides",
    deck: "Lec2",
    front: "Motion-to-photon target and frame budgets (60 / 72 / 90 / 120 Hz)?",
    back: "Motion-to-photon latency: a widely cited target is below about 20 ms.\nFrame budget = 1000 ms ÷ refresh rate.\n60 Hz → 16.7 ms · 72 Hz → 13.9 ms (Meta’s minimum for interactive Quest apps) · 90 Hz → 11.1 ms · 120 Hz → 8.3 ms."
  },
  {
    id: "lec2-reprojection",
    track: "slides",
    deck: "Lec2",
    front: "Timewarp / reprojection — what can it correct, and what can’t it?",
    back: "Timewarp: just before display, the compositor shifts the finished frame to the newest head pose.\nIt corrects head rotation and, with depth, small head movements.\nIt cannot move objects that animate on their own — those still judder."
  },
  {
    id: "lec2-cybersickness",
    track: "slides",
    deck: "Lec2",
    front: "Sensory conflict + design that reduces discomfort?",
    back: "Eyes see motion (optic flow); the inner ear feels none → cybersickness.\nSnap turn and teleport — remove continuous motion between two views.\nComfort vignette — darken the edges during motion.\nSteady frame rate — a stable rate matters more than a high but uneven one.\nStable reference and choice — floor, horizon or cockpit; comfort settings the user can change."
  },
  {
    id: "lec2-exit-menu",
    track: "slides",
    deck: "Lec2",
    front: "Exit Q: A menu floats 30 cm from the face. Name two problems and a fix for each.",
    back: "Problem 1: VAC / eye strain — eyes aim near but focus on the screen image ~1 m. Fix: place UI at 1 to 3 m.\nProblem 2: long near reading / face-zone clutter. Fix: short near views; keep menus out of the face zone."
  },
  {
    id: "lec2-exit-late",
    track: "slides",
    deck: "Lec2",
    front: "Exit Q: App targets 72 Hz but one frame takes 20 ms. What do you see when turning vs when an object moves?",
    back: "Turning: compositor re-projects the old frame to the new head pose — turning can still look smooth.\nMoving objects (and your own movement): stutter / judder — timewarp cannot animate them."
  },

  /* ========== SLIDES: Lec3 Controller-Free and Accessible VR ========== */
  {
    id: "lec3-key",
    track: "slides",
    deck: "Lec3",
    front: "Week 3 headlines — gaze, Fitts, teleport, XAUR, fallback?",
    back: "Gaze + dwell: look until the ring fills; re-arm stops a double click.\nMeasure targets in degrees — common guideline ≥ about 3°.\nTeleport: no flow of motion → less sensory conflict than smooth movement.\nInput fallback chain: controller → hand → gaze → pointer.\nDesign with XAUR (W3C XR Accessibility User Requirements)."
  },
  {
    id: "lec3-gaze",
    track: "slides",
    deck: "Lec3",
    front: "Head gaze vs eye gaze?",
    back: "Head gaze: a ray straight out of the middle of the view, marked by a reticle. Works on phone, viewer, every headset. Lab 3 uses it.\nEye gaze: eye tracking — faster and more precise; needs headset + consent. Vision Pro: look, then pinch."
  },
  {
    id: "lec3-dwell",
    track: "slides",
    deck: "Lec3",
    front: "Dwell: Lab 3 default times?",
    back: "Dwell 1.2 s by default (user can set 0.5 to 3 s).\nRe-arm 0.6 s with no new activation — one long look is not a double click.\nLook away: the ring empties, the timer goes back to 0."
  },
  {
    id: "lec3-midas",
    track: "slides",
    deck: "Lec3",
    front: "The Midas touch — four mitigations from the slide?",
    back: "Show progress — a ring fills so you can look away in time.\nLet the user set the dwell.\nRe-arm after each activation.\nKeep risky actions apart — Exit or Delete away, or ask for a second target."
  },
  {
    id: "lec3-fitts",
    track: "slides",
    deck: "Lec3",
    front: "Fitts’s law + why measure targets in degrees?",
    back: "MT = a + b log₂(D/W + 1). Higher index of difficulty → slower, harder target.\nBigger W or smaller D → lower ID.\nSize in meters stays the same when you move; size in degrees does not.\nCommon guideline for gaze targets: at least about 3°."
  },
  {
    id: "lec3-teleport",
    track: "slides",
    deck: "Lec3",
    front: "Teleport or smooth movement — sensory conflict?",
    back: "Smooth movement: the view flows for the whole trip — eyes see motion, inner ear feels none: sensory conflict.\nTeleport (blink): fade / move / fade in — no flow between start and pad → much less conflict.\nCost of teleport: you can lose track of where you are. Offer more than one way to move."
  },
  {
    id: "lec3-audio",
    track: "slides",
    deck: "Lec3",
    front: "ITD, ILD, and HRTF — what does each do?",
    back: "ITD: near ear hears first (mainly below ~1 kHz).\nILD: head shadows the far ear (mainly above ~1.5 kHz).\nTogether → left/right. HRTF (outer-ear filtering) → front/back/up/down.\nBinaural needs headphones."
  },
  {
    id: "lec3-fallback",
    track: "slides",
    deck: "Lec3",
    front: "The input fallback chain — exact order?",
    back: "1 Controller — ray and trigger\n2 Hand — pinch\n3 Gaze — look until the ring fills\n4 Pointer — click or tap\nSame actions behind every input. Page checks again when an input connects or disconnects."
  },
  {
    id: "lec3-xaur",
    track: "slides",
    deck: "Lec3",
    front: "XAUR needs from the lecture (name key ones)?",
    back: "Motion-agnostic input (need 2).\nTarget size (need 4) — large targets with space.\nColor and contrast (need 6).\nSafe harbor (need 11).\nInteraction speed (need 15) — timings can be changed.\nSickness triggers (need 16).\nAudio / mono (needs 17, 18).\nCaptions (need 19)."
  },
  {
    id: "lec3-safe-harbor",
    track: "slides",
    deck: "Lec3",
    front: "Safe harbor: a way out by gaze?",
    back: "Look down about 45°: Pause, Restart and Exit.\nThe dock follows your body, not your head — bring it to the middle of the view.\nStill works when gaze activation is off, paused, or a controller is connected."
  },
  {
    id: "lec3-exit-tremor",
    track: "slides",
    deck: "Lec3",
    front: "Exit Q: Head tremor — cannot select 3° buttons. Name three changes, least work to most.",
    back: "Least: increase target size / spacing.\nThen: longer dwell or another input (controller / tap).\nMost: redesign the interaction — bigger panels, snap-to-target, or a non-gaze primary path."
  },
  {
    id: "lec3-exit-seated",
    track: "slides",
    deck: "Lec3",
    front: "Exit Q: Seated, sound off — find the speaker? Leave without a controller?",
    back: "Yes: captions — the hum’s caption also gives direction and distance.\nLeave via the safe-harbor dock (look down → Exit / Pause) by gaze — no controller needed."
  },

  /* ========== SLIDES: Lec4 VR Hardware and SDKs ========== */
  {
    id: "lec4-key",
    track: "slides",
    deck: "Lec4",
    front: "Week 4 headlines — optics, tracking, OpenXR, XRI vs Meta?",
    back: "Displays + lenses shape FOV and sharpness.\nInside-out tracking: cameras + IMU; fails in dark / out of view.\nOpenXR: one standard API — N + M instead of N × M.\nRule of thumb: build the core in XRI; Meta only when you can name a feature XRI does not give."
  },
  {
    id: "lec4-lenses",
    track: "slides",
    deck: "Lec4",
    front: "Fresnel vs pancake lenses?",
    back: "Fresnel (Quest 2, Quest 3S): thin rings — cheap and light, but stray light: god rays; deeper headset.\nPancake (Quest 3): light crosses the gap three times — slimmer and sharper at the edges, but much of the light is lost.\nRenderer pre-distorts (barrel) so the lens looks straight."
  },
  {
    id: "lec4-fov",
    track: "slides",
    deck: "Lec4",
    front: "FOV vs resolution trade-off?",
    back: "For a fixed panel, wider FOV → fewer pixels per degree → fine text harder.\nQuest 3: 2064 × 2208 pixels per eye.\nMore pixels or more degrees both cost GPU work."
  },
  {
    id: "lec4-tracking",
    track: "slides",
    deck: "Lec4",
    front: "Outside-in vs inside-out tracking?",
    back: "Outside-in: room base stations (e.g. Lighthouse) — accurate, fixed room.\nInside-out: cameras on the headset (Quest 3) — works anywhere with light and texture; no extra hardware."
  },
  {
    id: "lec4-slam",
    track: "slides",
    deck: "Lec4",
    front: "SLAM and the IMU — what does each contribute?",
    back: "Headset cameras + SLAM: build a map and find yourself in it (tens of times a second).\nIMU: acceleration and rotation, hundreds of times a second — fills gaps between camera frames.\nFusion → 6DoF head pose every frame.\nController lights + controller IMU → 6DoF controller poses."
  },
  {
    id: "lec4-fail",
    track: "slides",
    deck: "Lec4",
    front: "When does Quest tracking fail — design rule?",
    back: "Fails: dark rooms, blank walls, mirrors/glass, fast motion; controller behind the back drifts or freezes after IMU guess.\nDesign rule: keep important actions where cameras can see the controllers.\nCollect only what the experience needs — do not save raw tracking logs that could identify a tester."
  },
  {
    id: "lec4-openxr",
    track: "slides",
    deck: "Lec4",
    front: "Why OpenXR? What problem does it solve?",
    back: "Before: N apps × M headset APIs.\nAfter: each app and each runtime speak one standard (Khronos OpenXR 1.0, 2019).\nN + M: each side supports one standard.\nOne project can target Quest, Galaxy XR, etc."
  },
  {
    id: "lec4-xri-meta",
    track: "slides",
    deck: "Lec4",
    front: "XRI on OpenXR vs Meta XR SDK — rule of thumb?",
    back: "XRI on OpenXR: the core — any OpenXR headset; XR Origin, grab, ray, poke, UI, locomotion, simulator. Labs 4–6.\nMeta XR SDK: for comparison — Quest / Horizon OS features; optional.\nRule of thumb: build the core in XRI; add Meta only when you can name the feature XRI does not give.\nNever put Meta’s camera rig and an XR Origin in the same scene."
  },
  {
    id: "lec4-platforms",
    track: "slides",
    deck: "Lec4",
    front: "Standalone vs PC VR vs Meta Horizon Link?",
    back: "Standalone: mobile chip in the headset — strict budget. Every test that counts: Build And Run.\nPC VR: desktop GPU — highest fidelity; not used in the labs.\nHorizon Link: PC renders, Quest displays — fast iteration; FPS is the PC’s, not the Quest’s."
  },
  {
    id: "lec4-exit-openxr",
    track: "slides",
    deck: "Lec4",
    front: "Exit Q: Quest 3 now, Galaxy XR next year — which standard? What could break it?",
    back: "OpenXR makes that possible.\nWhat can break it: Meta-only APIs, Meta’s camera rig instead of XR Origin, or Quest-only packages without OpenXR paths."
  },
  {
    id: "lec4-exit-quiver",
    track: "slides",
    deck: "Lec4",
    front: "Exit Q: A quiver on your back — inside-out problem and redesign?",
    back: "Inside-out: cameras lose the controller behind the back → pose drifts or freezes.\nRedesign: keep grab targets in view (hip / chest quiver, front pouch) or use a gesture that stays in camera FOV."
  },

  /* ========== SLIDES: Lec5 3D User Interface Design ========== */
  {
    id: "lec5-key",
    track: "slides",
    deck: "Lec5",
    front: "Week 5 headlines — five tasks, ray/poke/grab, hands, UI?",
    back: "Bowman’s five tasks: selection, manipulation, travel, wayfinding, system control.\nChoose ray / poke / grab by distance.\nNorman: affordance, signifier, feedback, constraint and mapping.\nHands: natural, but no haptics; fail out of view / low light.\nWorld- or body-locked UI; avoid head-locked menus."
  },
  {
    id: "lec5-five-tasks",
    track: "slides",
    deck: "Lec5",
    front: "Bowman’s five 3D UI tasks + one technique each?",
    back: "Selection — virtual hand, ray casting, gaze and dwell, image plane.\nManipulation — direct grab, HOMER, two-handed.\nTravel — teleport, steering, real walking.\nWayfinding — landmarks, maps and trails.\nSystem control — hand menus, voice and gestures.\nAsk: which task is this, and which technique fits at this distance?"
  },
  {
    id: "lec5-selection",
    track: "slides",
    deck: "Lec5",
    front: "Virtual hand vs ray vs image plane vs Go-Go / HOMER?",
    back: "Virtual hand: touch within about arm’s reach (~0.6 m).\nRay casting: point far — shake amplifies at distance.\nImage plane: cover the object with fingers in the view.\nHOMER: Hand-centered Object Manipulation Extending Ray-casting — select with a ray, then manipulate."
  },
  {
    id: "lec5-norman",
    track: "slides",
    deck: "Lec5",
    front: "Norman’s terms in VR — affordance, signifier, feedback, constraint?",
    back: "Affordance: what an object lets you do. Perceived affordance: it looks as if you can grab it.\nSignifier: a glow when the hand is near, an outline, a label.\nFeedback: the system answers every action — color, sound, vibration on controllers.\nConstraint and mapping: a slider stays on its rail; a lever moves the way the thing it controls moves."
  },
  {
    id: "lec5-ray-poke-grab",
    track: "slides",
    deck: "Lec5",
    front: "When ray, poke, or grab?",
    back: "Within reach (~0.6 m): poke for buttons/sliders; grab to pick up / move / throw.\nFar or big panels: ray.\nWeak points: ray shake at distance; poke — nothing to feel, so the button must react; grab — no weight, small objects get lost.\nIn XRI: Select is the grip or a pinch; UI Press is the trigger or a pinch."
  },
  {
    id: "lec5-hands-limits",
    track: "slides",
    deck: "Lec5",
    front: "Hand tracking — strengths and limits (slide)?",
    back: "Pipeline: headset cameras → find each hand → estimate joints (26 per hand) → XRI pinch / poke / grab.\nStrengths: nothing to hold; natural poke; quick for visitors.\nLimits: no haptics; low light, one hand over the other, or hands out of view — confidence drops; hand shakes or disappears.\nKeep the fallback chain."
  },
  {
    id: "lec5-ui-distance",
    track: "slides",
    deck: "Lec5",
    front: "Where to put poke vs ray panels? Target size?",
    back: "Poke panels: about 42–46 cm, within easy reach, slightly below eyes.\nAvoid the awkward 0.5–0.8 m zone.\nRay panels: about 0.8–3 m.\nTargets in degrees (Fitts / angular size); Meta guidance ~22 mm poke buttons, ~12 mm apart."
  },
  {
    id: "lec5-ui-locking",
    track: "slides",
    deck: "Lec5",
    front: "World-locked vs body/hand-locked vs head-locked UI?",
    back: "World-locked: fixed in the room — stable.\nBody- / hand-locked: always in reach (wrist menu).\nHead-locked: glued to the view — avoid for menus; only tiny indicators.\nDiegetic UI is part of the world (watch, dial on a machine)."
  },
  {
    id: "lec5-exit-tasks",
    track: "slides",
    deck: "Lec5",
    front: "Exit Q: Name the task — pressing a button on a panel, moving a chair, going to the next room, opening the settings. Which still work if hand tracking drops out?",
    back: "Pressing a button on a panel — system control (selection).\nMoving a chair — manipulation.\nGoing to the next room — travel.\nOpening the settings — system control.\nIf hand tracking drops: controllers (same actions; fallback chain) still work."
  },
  {
    id: "lec5-exit-miss",
    track: "slides",
    deck: "Lec5",
    front: "Exit Q: Your poke buttons are 2 cm wide at 0.6 m, and users miss them. Name two changes.",
    back: "Make them larger in angular size (bigger buttons / Meta ~22 mm+).\nAdd spacing between targets.\n(Or move to a better distance / switch frequent actions to ray.)"
  },

  /* ========== SLIDES: Lec6 Immersive Environments and Performance ========== */
  {
    id: "lec6-key",
    track: "slides",
    deck: "Lec6",
    front: "Week 6 headlines — a place, not a menu; keep every frame on time?",
    back: "A place, not a menu: presence via scale, light, sound.\nKeep every frame on time — frame budget at 72 Hz ≈ 13.9 ms.\nMeasure average FPS and the 1% low — stutter hides in the average."
  },
  {
    id: "lec6-slater",
    track: "slides",
    deck: "Lec6",
    front: "Place illusion vs plausibility (Slater 2009)?",
    back: "Place illusion — “I am in this place”: head tracking with low latency; a stable frame rate; correct scale; sound from places.\nPlausibility — “What is happening is really happening”: the world reacts to you; rules and physics stay the same; your body: there, yours, in your control.\nMel Slater splits presence into these two parts."
  },
  {
    id: "lec6-breaks",
    track: "slides",
    deck: "Lec6",
    front: "What breaks presence — four headings from the slides?",
    back: "Scale — wrong sizes / eye height.\nLighting — inconsistent light / no shadows → objects float.\nSound — a silent room feels dead.\nFrame rate — judder breaks presence and can sicken."
  },
  {
    id: "lec6-scale",
    track: "slides",
    deck: "Lec6",
    front: "Scale rule for Unity VR scenes?",
    back: "1 unit = 1 meter.\nUse familiar real-sized objects (e.g. a sofa) as anchors.\nEye height comes from tracking (~1.6 m standing).\nCheck scale in the headset — the desktop view hides it."
  },
  {
    id: "lec6-light",
    track: "slides",
    deck: "Lec6",
    front: "Real-time vs baked light on a mobile chip?",
    back: "Real-time: every frame; each shadowed light redraws the scene from the light.\nBaked: computed once into lightmaps — almost free at runtime for statics.\nLight probes light movers.\nBake statics; keep ≤1 real-time light on a mobile chip."
  },
  {
    id: "lec6-sound",
    track: "slides",
    deck: "Lec6",
    front: "Sound in space — three lecture tips?",
    back: "Sounds from places — Spatial Blend 1.\nA quiet ambient so the room isn’t dead — Blend 0.\nA visual cue / caption for important sounds for players who can’t hear them."
  },
  {
    id: "lec6-fps",
    track: "slides",
    deck: "Lec6",
    front: "Average FPS vs 1% low — why both?",
    back: "Average FPS over a fixed walkthrough — are you near 72 at 72 Hz?\n1% low: the slowest 1% of frames — an average of 72 can hide judder you feel.\nMeasure on the headset; change one thing; remeasure the same path."
  },
  {
    id: "lec6-fixes",
    track: "slides",
    deck: "Lec6",
    front: "Two performance fixes from the slides — and their costs?",
    back: "Shadows off — less GPU; objects may float.\nRender Scale 0.8 — fewer pixels; text softer.\nEvery fix has a cost — write it next to the gain."
  },
  {
    id: "lec6-exit",
    track: "slides",
    deck: "Lec6",
    front: "Exit Q: Average is about 71 FPS, but a tester says moving things stutter when they look toward the window. Which number shows this, and what would you look for?",
    back: "The 1% low (slowest frames) shows the stutter — not the average.\nLook toward the window for GPU spikes: shadows, extra lights, overdraw, high-cost materials / particles.\nChange one thing; remeasure the same walkthrough."
  }
];
