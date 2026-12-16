/* HCD-545 Demo Cards — Emergency (demo) + From slides (Lec1–6) */
window.FLASHCARDS = [
  /* ========== EMERGENCY: S1 Integrate VR Platforms ========== */
  {
    id: "s1-webxr",
    track: "emergency",
    deck: "S1",
    front: "What is WebXR?",
    back: "WebXR is a browser API for immersive VR/AR sessions. It lets a webpage enter an XR session, render stereo frames, and read headset/controller input without a native app install."
  },
  {
    id: "s1-issession",
    track: "emergency",
    deck: "S1",
    front: "Why use isSessionSupported — not userAgent?",
    back: "isSessionSupported checks whether this browser/device can actually run an immersive-vr (or AR) session. User-agent sniffing lies across browsers and OS builds; capability detection is the reliable gate before showing Enter VR."
  },
  {
    id: "s1-dof",
    track: "emergency",
    deck: "S1",
    front: "3DoF vs 6DoF — what’s the difference?",
    back: "3DoF tracks orientation only (yaw/pitch/roll) — you can look around but not walk in space. 6DoF adds position (x/y/z), so you can lean, duck, and move; that needs positional tracking."
  },
  {
    id: "s1-insideout",
    track: "emergency",
    deck: "S1",
    front: "What is inside-out tracking?",
    back: "Cameras on the headset watch the room and compute pose — no external base stations required. Most consumer headsets and phone AR use this approach."
  },
  {
    id: "s1-controller-fallback",
    track: "emergency",
    deck: "S1",
    front: "Controller leaves view — what happens / what’s the fallback?",
    back: "Inside-out systems lose accurate controller pose when cameras can’t see it. Fall back to the next input in the chain (hands, gaze, or screen pointer) so the user can still select."
  },
  {
    id: "s1-stereo",
    track: "emergency",
    deck: "S1",
    front: "What is stereo rendering and why do we need it?",
    back: "Stereo means drawing a slightly different image for each eye so depth cues match real vision. Without it, the scene looks flat and immersion breaks in a headset."
  },
  {
    id: "s1-ipd",
    track: "emergency",
    deck: "S1",
    front: "What is IPD, and what’s a typical range?",
    back: "IPD is interpupillary distance — the spacing between the eyes (and thus between stereo cameras). Typical adult range is about 55–70 mm; wrong IPD causes blur or strain."
  },
  {
    id: "s1-lenses",
    track: "emergency",
    deck: "S1",
    front: "Why do VR headsets need lenses?",
    back: "Screens sit centimeters from the eyes. Lenses focus and warp the image so the display looks sharp and fills a wide field of view at that short distance."
  },
  {
    id: "s1-framebudget",
    track: "emergency",
    deck: "S1",
    front: "What’s the frame budget at 72 Hz and at 60 Hz?",
    back: "At 72 Hz you have about 13.9 ms per frame; at 60 Hz about 16.7 ms. Missing that budget means late or dropped frames and discomfort."
  },
  {
    id: "s1-lateframe",
    track: "emergency",
    deck: "S1",
    front: "What does a late frame look or feel like?",
    back: "Judder, stutter, or world lag when you turn your head. It feels wrong immediately — users get discomfort or cybersickness faster than with a steady frame rate."
  },
  {
    id: "s1-openxr",
    track: "emergency",
    deck: "S1",
    front: "What is OpenXR and why mention it?",
    back: "OpenXR is a cross-vendor native API so one app can target many headsets. On the web we use WebXR; OpenXR is the parallel idea for native builds across Quest, PCVR, etc."
  },
  {
    id: "s1-inputorder",
    track: "emergency",
    deck: "S1",
    front: "What’s the preferred input order?",
    back: "Controller → hands → gaze → pointer. Prefer the richest, most precise input available, then degrade gracefully when it isn’t."
  },

  /* ========== EMERGENCY: S2 Design 3D UIs ========== */
  {
    id: "s2-dwell",
    track: "emergency",
    deck: "S2",
    front: "What is a gaze dwell timer?",
    back: "Selection fires after the user keeps looking at a target for a set time (e.g. 1–1.5 s). It replaces a click when you only have head gaze."
  },
  {
    id: "s2-rearm",
    track: "emergency",
    deck: "S2",
    front: "What does reset / re-arm mean for gaze?",
    back: "After a selection, gaze input is disabled until the user looks away (or wait ends), then re-armed. That stops accidental double-fires on the same target."
  },
  {
    id: "s2-midas",
    track: "emergency",
    deck: "S2",
    front: "What is the Midas touch problem — and the fix?",
    back: "Everything you look at gets selected unintentionally. Fix with dwell delay, re-arm after select, clear hover feedback, and generous inactive ‘safe’ zones."
  },
  {
    id: "s2-fitts",
    track: "emergency",
    deck: "S2",
    front: "What does Fitts’s law say for VR targets?",
    back: "Time to hit a target rises with distance and falls with size. Make interactive objects large enough in visual angle and keep frequent targets easy to reach."
  },
  {
    id: "s2-targetsize",
    track: "emergency",
    deck: "S2",
    front: "Target size for A1 — what’s the rule?",
    back: "Use angular size in degrees of visual angle. For A1, targets should be at least about 3° so gaze/dwell stays reliable on phone and headset."
  },
  {
    id: "s2-a11y",
    track: "emergency",
    deck: "S2",
    front: "Name VR accessibility levers you should mention.",
    back: "Size (large targets), speed (adjustable dwell / locomotion), contrast, captions or audio alternatives, and a safe harbor / pause so users can rest without selecting."
  },
  {
    id: "s2-bowman",
    track: "emergency",
    deck: "S2",
    front: "What are Bowman’s five interaction tasks?",
    back: "Selection, manipulation, travel, wayfinding, and system control. Frame your demo UI against these categories."
  },
  {
    id: "s2-norman",
    track: "emergency",
    deck: "S2",
    front: "Norman: affordance, signifier, feedback, constraint — one line each?",
    back: "Affordance: what actions are possible. Signifier: cues that reveal them. Feedback: confirm what happened. Constraint: limit bad actions so the right path is obvious."
  },
  {
    id: "s2-poke-ray",
    track: "emergency",
    deck: "S2",
    front: "Poke/grab vs ray — when, and where put menus?",
    back: "Poke or grab for objects within arm’s reach; use a ray for distant UI. Place menus in comfortable reach or at a stable mid-distance — not stuck to the far sky."
  },

  /* ========== EMERGENCY: S3 Immersive Environments ========== */
  {
    id: "s3-immersion-presence",
    track: "emergency",
    deck: "S3",
    front: "Immersion vs presence?",
    back: "Immersion is the technical sensory wrap (stereo, tracking, FOV). Presence is the feeling of ‘being there.’ Strong immersion supports presence; presence is the subjective outcome."
  },
  {
    id: "s3-consistency",
    track: "emergency",
    deck: "S3",
    front: "Why does consistency beat realism?",
    back: "Users forgive stylized worlds if physics, scale, lighting, and interaction rules stay consistent. Inconsistent ‘almost real’ breaks presence faster than a coherent simple look."
  },
  {
    id: "s3-illusions",
    track: "emergency",
    deck: "S3",
    front: "Place illusion vs plausibility illusion?",
    back: "Place illusion: you feel you’re in a place. Plausibility: events there seem credible. Both support presence; one without the other feels broken."
  },
  {
    id: "s3-scale-light-sound",
    track: "emergency",
    deck: "S3",
    front: "Why mention scale, lighting, shadows, and sound?",
    back: "Correct scale anchors the body; lighting and shadows ground objects in space; spatial sound sells distance and direction. Together they sell the place illusion."
  },
  {
    id: "s3-cybersickness",
    track: "emergency",
    deck: "S3",
    front: "Cybersickness — comfort tools to name?",
    back: "Vignette on move, snap turn, teleport instead of smooth locomotion, and respect reduced-motion preferences. Keep frame rate stable to cut sensory conflict."
  },
  {
    id: "s3-fps",
    track: "emergency",
    deck: "S3",
    front: "Average FPS vs 1% low — why both matter?",
    back: "Average FPS can look fine while rare spikes still hitch. 1% low (worst frames) shows stutter users feel; optimize for smooth lows, not just a high average."
  },

  /* ========== EMERGENCY: My A1 ========== */
  {
    id: "a1-task",
    track: "emergency",
    deck: "A1",
    front: "What’s the A1 size-check task flow?",
    back: "Gaze through Start → Ingenuity (0.49 m) → Hubble (13.2 m) → Webb sunshield (21.2×14.2 m) → Done. User compares real spacecraft scales in VR."
  },
  {
    id: "a1-url",
    track: "emergency",
    deck: "A1",
    front: "What’s the live A1 URL?",
    back: "https://phyo991.github.io/hcd545-webxr/a1/ — open that in a WebXR-capable browser or phone for the demo."
  },
  {
    id: "a1-files",
    track: "emergency",
    deck: "A1",
    front: "Which project files should you be able to name?",
    back: "my-interaction.js (go() flow), adapt.js (phoneBudget: PR=1, shadow 512, half sky), gaze.js (dwell/rearm), input.js (input chain), main.js (ENTER VR only after isSessionSupported)."
  },
  {
    id: "a1-phone",
    track: "emergency",
    deck: "A1",
    front: "Phone performance claim for the demo?",
    back: "Target ≥30 fps stereo on phone; measured about ~60 fps on Android. Say the number you measured if asked."
  },
  {
    id: "a1-headset",
    track: "emergency",
    deck: "A1",
    front: "What if they ask about headset testing?",
    back: "If you haven’t tested on a headset yet, say clearly: “not tested on headset.” Don’t invent a Quest result."
  },
  {
    id: "a1-2min",
    track: "emergency",
    deck: "A1",
    front: "2-minute change ideas if they ask “what next?”",
    back: "Tune the dwell default time, or add another size-check target. Small, demo-safe tweaks that show you know the interaction loop."
  },
  {
    id: "a1-credits",
    track: "emergency",
    deck: "A1",
    front: "Credits / data sourcing for A1?",
    back: "NASA models, self-hosted GLB files, no live API. Keeps the demo offline-safe and attribution clear."
  },

  /* ========== SLIDES: Lec1 Introduction to XR and VR ========== */
  {
    id: "lec1-key",
    track: "slides",
    deck: "Lec1",
    front: "Week 1 key message — what should you remember?",
    back: "XR is the umbrella for AR, MR, and VR on one continuum. Immersion is what the system provides; presence is what the user feels. A VR system is a loop: tracking → application → rendering → display."
  },
  {
    id: "lec1-xr-umbrella",
    track: "slides",
    deck: "Lec1",
    front: "XR vs AR vs MR vs VR?",
    back: "XR is the umbrella, not a fourth technology. AR adds virtual things to the real world. MR blends real and virtual so they interact. VR: the whole scene is virtual."
  },
  {
    id: "lec1-continuum",
    track: "slides",
    deck: "Lec1",
    front: "How can one headset slide along the continuum?",
    back: "Quest 3 is a VR headset with colour passthrough. Software can show a real room, passthrough + virtual objects (MR), or a fully virtual scene (VR)."
  },
  {
    id: "lec1-immersion-presence",
    track: "slides",
    deck: "Lec1",
    front: "Immersion is not presence — instructor wording?",
    back: "Immersion: a property of the technology (FOV, tracking, resolution, audio) — objective. Presence: a property of the user — the feeling of being there while the body is elsewhere."
  },
  {
    id: "lec1-presence-factors",
    track: "slides",
    deck: "Lec1",
    front: "Name four factors that influence presence.",
    back: "Vividness (detailed sensory input), interactivity (environment responds), a virtual body/avatar, and consistency of sensory cues."
  },
  {
    id: "lec1-vr-loop",
    track: "slides",
    deck: "Lec1",
    front: "What are the four stages of the VR loop?",
    back: "Tracking → Application → Rendering → Display. Example: viewer pose / phone orientation → your animation loop → WebGLRenderer → headset compositor or phone screen."
  },
  {
    id: "lec1-issession",
    track: "slides",
    deck: "Lec1",
    front: "isSessionSupported('immersive-vr') — true, false, undefined?",
    back: "true: browser reports VR support (emulator or headset). false: WebXR present but no VR device (laptop alone). undefined: no WebXR at all (e.g. iPhone)."
  },
  {
    id: "lec1-emulator",
    track: "slides",
    deck: "Lec1",
    front: "What can the WebXR emulator NOT show?",
    back: "Real tracking, comfort, lens optics / FOV, and true headset latency. Mouse stands in for head movement; laptop timing is not headset timing."
  },
  {
    id: "lec1-exit-presence",
    track: "slides",
    deck: "Lec1",
    front: "Exit Q: Same headset; one felt on the ledge, one saw a game. Immersion or presence?",
    back: "Presence. Same headset means the same immersion (technology). The difference is what each user felt — presence."
  },
  {
    id: "lec1-exit-aip",
    track: "slides",
    deck: "Lec1",
    front: "Exit Q: Phone 3D room follows head turns — lowest AIP axis, and how raise it?",
    back: "Interaction is lowest (you can look, not really act on the world). Raise it by adding selection/manipulation — e.g. gaze dwell, tap, or controllers. (AIP = Autonomy, Interaction, Presence.)"
  },

  /* ========== SLIDES: Lec2 Perception Principles ========== */
  {
    id: "lec2-key",
    track: "slides",
    deck: "Lec2",
    front: "Week 2 key message — what should you remember?",
    back: "Depth needs monocular + binocular cues; stereo is strongest up close. VAC tires the eyes. Stay in the frame budget. Sensory conflict drives cybersickness — snap, teleport, vignette help."
  },
  {
    id: "lec2-depth-cues",
    track: "slides",
    deck: "Lec2",
    front: "Monocular vs binocular depth cues — name examples.",
    back: "Monocular: pictorial (size, perspective, occlusion, texture, shading, haze), motion parallax, accommodation. Binocular: disparity and vergence. Headsets with tracking add/strengthen parallax and stereo."
  },
  {
    id: "lec2-parallax-dof",
    track: "slides",
    deck: "Lec2",
    front: "Why does motion parallax need head position (6DoF)?",
    back: "Phone 3DoF only knows orientation — turning barely moves the viewpoint. 6DoF tracks position, so leaning moves near objects across the view faster than far ones."
  },
  {
    id: "lec2-ipd-size",
    track: "slides",
    deck: "Lec2",
    front: "If rendered IPD is larger than yours, how does the world look?",
    back: "The world looks smaller. If rendered IPD is smaller than yours, the world looks larger. Adults ~55–70 mm; common default 64 mm."
  },
  {
    id: "lec2-vac",
    track: "slides",
    deck: "Lec2",
    front: "What is the vergence-accommodation conflict (VAC)?",
    back: "In a headset, eyes aim (vergence) at a near virtual object but focus (accommodate) on the screen image ~1 m away. Distances disagree — eyes tire faster than in a real room."
  },
  {
    id: "lec2-vac-design",
    track: "slides",
    deck: "Lec2",
    front: "How do you design around the VAC?",
    back: "Put UI/text at about 1–3 m. Avoid long near work closer than ~0.5 m. Avoid fast near-to-far depth changes. Most consumer headsets have one fixed focus."
  },
  {
    id: "lec2-mtp-budget",
    track: "slides",
    deck: "Lec2",
    front: "Motion-to-photon target and frame budgets (60/72/90/120 Hz)?",
    back: "Widely cited MTP target: below ~20 ms. Frame budget = 1000 ÷ Hz → 16.7 / 13.9 / 11.1 / 8.3 ms. Meta’s interactive Quest minimum often cited at 72 Hz."
  },
  {
    id: "lec2-timewarp",
    track: "slides",
    deck: "Lec2",
    front: "What can timewarp / reprojection correct — and what can’t it?",
    back: "It shifts a finished frame to the newest head pose (rotation; with depth, small head moves). It cannot correctly move objects that animate on their own — those still judder."
  },
  {
    id: "lec2-sensory-conflict",
    track: "slides",
    deck: "Lec2",
    front: "Sensory conflict theory in one sentence + comfort tools?",
    back: "Eyes see motion (optic flow) while the inner ear feels none → nausea/dizziness. Reduce with snap turn, teleport, comfort vignette, steady frame rate, and a stable reference (floor/horizon/cockpit)."
  },
  {
    id: "lec2-exit-menu",
    track: "slides",
    deck: "Lec2",
    front: "Exit Q: Menu floats 30 cm from the face — two problems and fixes?",
    back: "1) VAC / eye strain — move UI to ~1–3 m. 2) Uncomfortable/near focus and FOV clutter — keep menus out of the face zone; avoid long near reading. (Also harder stereo/IPD comfort.)"
  },
  {
    id: "lec2-exit-late",
    track: "slides",
    deck: "Lec2",
    front: "Exit Q: 72 Hz app but one frame takes 20 ms — turning vs moving object?",
    back: "Turning: compositor reprojects the old frame to the new pose, so head turns can still look smooth. Moving objects (and your own motion) stutter / judder because timewarp can’t animate them."
  },

  /* ========== SLIDES: Lec3 Controller-Free and Accessible VR ========== */
  {
    id: "lec3-key",
    track: "slides",
    deck: "Lec3",
    front: "Week 3 key message — what should you remember?",
    back: "Gaze + dwell selects without a controller; re-arm stops double-fires. Measure targets in degrees (≥~3°). Teleport cuts sensory conflict. Input fallback: controller → hand → gaze → pointer. Design with XAUR."
  },
  {
    id: "lec3-gaze-types",
    track: "slides",
    deck: "Lec3",
    front: "Head gaze vs eye gaze?",
    back: "Head gaze: a ray from the middle of the view with a reticle — works on phone, viewer, every headset. Eye gaze: eye tracking — faster/more precise, needs hardware + consent (e.g. Vision Pro: look then pinch)."
  },
  {
    id: "lec3-dwell-rearm",
    track: "slides",
    deck: "Lec3",
    front: "Lab 3 default dwell and re-arm times?",
    back: "Dwell 1.2 s (user can set 0.5–3 s). Re-arm 0.6 s with no new activation so one long look is not a double click. Looking away empties the ring and resets the timer."
  },
  {
    id: "lec3-midas",
    track: "slides",
    deck: "Lec3",
    front: "Midas touch — four mitigations from the slides?",
    back: "Show progress (ring fills), let the user set dwell, re-arm after each activation, and keep risky actions (Exit/Delete) apart or require a second target."
  },
  {
    id: "lec3-fitts-angle",
    track: "slides",
    deck: "Lec3",
    front: "Fitts’s law + why measure targets in degrees?",
    back: "MT rises with distance/width ratio (index of difficulty). Size in meters stays fixed when you move; angular size changes. Guideline for gaze targets: at least about 3°."
  },
  {
    id: "lec3-teleport",
    track: "slides",
    deck: "Lec3",
    front: "Teleport vs smooth movement for comfort?",
    back: "Smooth: continuous optic flow while the body is still → sensory conflict. Teleport: fade/blink with no flow between start and pad → much less conflict; cost is possible disorientation. Offer more than one way to move."
  },
  {
    id: "lec3-hrtf",
    track: "slides",
    deck: "Lec3",
    front: "ITD, ILD, and HRTF — what does each do?",
    back: "ITD: near ear hears first (mainly <~1 kHz). ILD: head shadows the far ear (mainly >~1.5 kHz). Together they give left/right; HRTF (outer-ear filtering) adds front/back/up/down. Binaural needs headphones."
  },
  {
    id: "lec3-fallback",
    track: "slides",
    deck: "Lec3",
    front: "Input fallback chain (exact order)?",
    back: "1 Controller (ray + trigger) → 2 Hand (pinch) → 3 Gaze (dwell ring) → 4 Pointer (click/tap). Same actions behind every input; page rechecks when devices connect/disconnect."
  },
  {
    id: "lec3-xaur",
    track: "slides",
    deck: "Lec3",
    front: "Name key XAUR needs from the lecture.",
    back: "Motion-agnostic input, large targets, adjustable interaction speed, colour/contrast, safe harbor, avoid sickness triggers, spatial audio + mono option, and captions."
  },
  {
    id: "lec3-safe-harbor",
    track: "slides",
    deck: "Lec3",
    front: "What is the safe-harbor dock in Lab 3?",
    back: "Look down ~45° for Pause, Restart, Exit. Dock follows the body (not head) so you can bring it into view. Still works when dwell is off/paused or a controller is connected."
  },
  {
    id: "lec3-exit-tremor",
    track: "slides",
    deck: "Lec3",
    front: "Exit Q: Head tremor can’t select 3° buttons — three changes, least→most work?",
    back: "Least: increase target size / spacing. Then: longer dwell or another input (controller/tap). Most: redesign interaction (e.g. bigger panels, snap-to-target, or non-gaze primary path)."
  },
  {
    id: "lec3-exit-seated",
    track: "slides",
    deck: "Lec3",
    front: "Exit Q: Seated, sound off — find the speaker? Leave without a controller?",
    back: "Yes: captions give direction/distance for the hum. Leave via the safe-harbor dock (look down → Exit/Pause) by gaze — no controller needed."
  },

  /* ========== SLIDES: Lec4 VR Hardware and SDKs ========== */
  {
    id: "lec4-key",
    track: "slides",
    deck: "Lec4",
    front: "Week 4 key message — what should you remember?",
    back: "Displays + lenses shape FOV and sharpness. Inside-out tracking (cameras + IMU) fails in dark/out of view. OpenXR = one API for many headsets. Build core in XRI; Meta SDK only when you need a named Quest feature."
  },
  {
    id: "lec4-lenses",
    track: "slides",
    deck: "Lec4",
    front: "Fresnel vs pancake lenses?",
    back: "Fresnel (Quest 2/3S): thin/cheap/light but god rays. Pancake (Quest 3): light folds three times → slimmer/sharper edges but much brightness lost. Renderer pre-distorts (barrel) so the lens looks straight."
  },
  {
    id: "lec4-fov-ppd",
    track: "slides",
    deck: "Lec4",
    front: "FOV vs resolution trade-off?",
    back: "For a fixed panel, wider FOV → fewer pixels per degree → fine text harder. Quest 3: 2064×2208 per eye. More pixels or more degrees both cost GPU work."
  },
  {
    id: "lec4-tracking",
    track: "slides",
    deck: "Lec4",
    front: "Outside-in vs inside-out tracking?",
    back: "Outside-in: room base stations (e.g. Lighthouse) — accurate, fixed room. Inside-out: cameras on the headset (Quest 3) — works anywhere with light/texture; no extra hardware."
  },
  {
    id: "lec4-slam-imu",
    track: "slides",
    deck: "Lec4",
    front: "SLAM + IMU — what does each contribute?",
    back: "Cameras + SLAM build a map and localize many times/sec. IMU samples accel/rotation hundreds of times/sec and fills gaps between camera frames. Fusion → 6DoF head pose every frame."
  },
  {
    id: "lec4-tracking-fail",
    track: "slides",
    deck: "Lec4",
    front: "When does Quest tracking fail — design rule?",
    back: "Dark rooms, blank walls, mirrors/glass, fast motion; controller behind the back drifts/freezes after IMU guess. Design rule: keep important actions where cameras can see the controllers."
  },
  {
    id: "lec4-openxr",
    track: "slides",
    deck: "Lec4",
    front: "Why OpenXR? What problem does it solve?",
    back: "Before: N apps × M headset APIs. After: each app and each runtime speak one standard (Khronos OpenXR 1.0, 2019). One project can target Quest, Galaxy XR, etc."
  },
  {
    id: "lec4-xri-vs-meta",
    track: "slides",
    deck: "Lec4",
    front: "XRI on OpenXR vs Meta XR SDK — rule of thumb?",
    back: "Build the core in XRI (any OpenXR headset). Add a Meta component only when you can name a feature XRI doesn’t give. Never put Meta’s camera rig and an XR Origin in the same scene."
  },
  {
    id: "lec4-platforms",
    track: "slides",
    deck: "Lec4",
    front: "Standalone vs PC VR vs Horizon Link?",
    back: "Standalone: chip in headset, strict budget — lab tests that count use Build And Run. PC VR: desktop GPU, highest fidelity. Link: PC renders, Quest displays — good for iteration; FPS is the PC’s."
  },
  {
    id: "lec4-exit-openxr",
    track: "slides",
    deck: "Lec4",
    front: "Exit Q: Quest 3 now, Galaxy XR next year — which standard? What breaks it?",
    back: "OpenXR makes it possible. Meta-only APIs, Meta camera rig instead of XR Origin, or Quest-only packages without OpenXR paths can lock you to one runtime."
  },
  {
    id: "lec4-exit-quiver",
    track: "slides",
    deck: "Lec4",
    front: "Exit Q: Quiver on your back — inside-out problem and redesign?",
    back: "Cameras lose the controller behind the back → pose drifts/freezes. Redesign: keep grab targets in view (hip/chest quiver, front pouch) or use a gesture that stays in camera FOV."
  },

  /* ========== SLIDES: Lec5 3D User Interface Design ========== */
  {
    id: "lec5-key",
    track: "slides",
    deck: "Lec5",
    front: "Week 5 key message — what should you remember?",
    back: "Bowman’s five tasks. Choose ray / poke / grab by distance. Norman affordance + feedback every action. Hands: natural but no haptics and fail out of view. World- or body-locked UI; avoid head-locked menus."
  },
  {
    id: "lec5-five-tasks",
    track: "slides",
    deck: "Lec5",
    front: "Bowman’s five 3D UI tasks + one technique each?",
    back: "Selection (ray/gaze), manipulation (grab/HOMER), travel (teleport/steering), wayfinding (landmarks/maps), system control (hand menus/voice). Ask: which task, which technique at this distance?"
  },
  {
    id: "lec5-selection",
    track: "slides",
    deck: "Lec5",
    front: "Virtual hand vs ray vs image plane vs Go-Go?",
    back: "Virtual hand: touch within ~0.6 m. Ray: point far, but shake amplifies. Image plane: cover object with fingers in view. Go-Go: virtual arm grows beyond real reach (less precise feel)."
  },
  {
    id: "lec5-norman",
    track: "slides",
    deck: "Lec5",
    front: "Norman’s terms in VR — affordance, signifier, feedback, constraint?",
    back: "Affordance: what you can do (looks grabable). Signifier: glow/outline/label. Feedback: color, sound, vibration after every action. Constraint/mapping: slider on a rail; control moves like the thing it drives."
  },
  {
    id: "lec5-ray-poke-grab",
    track: "slides",
    deck: "Lec5",
    front: "When ray, poke, or grab?",
    back: "Within ~0.6 m: poke for buttons/sliders; grab to pick up/move/throw. Far or big panels: ray. Meta: poke for a few buttons in reach; ray for out-of-reach panels with many items."
  },
  {
    id: "lec5-hands-limits",
    track: "slides",
    deck: "Lec5",
    front: "Hand tracking strengths and limits?",
    back: "Strengths: nothing to hold, natural poke, quick for visitors. Limits: no haptics; lost out of view / crossing / low light; arm fatigue; shaky joints → small targets hard. Keep fallback chain."
  },
  {
    id: "lec5-ui-distance",
    track: "slides",
    deck: "Lec5",
    front: "Where to put poke vs ray panels? Target size?",
    back: "Poke panels: ~42–46 cm, within easy reach, slightly below eyes. Avoid 0.5–0.8 m awkward zone. Ray panels: ~0.8–3 m. Targets ≥~2.5–3°; Meta min ~22 mm poke buttons, 12 mm apart."
  },
  {
    id: "lec5-ui-locking",
    track: "slides",
    deck: "Lec5",
    front: "World-locked vs body/hand-locked vs head-locked UI?",
    back: "World-locked: fixed in room — stable. Body/hand-locked: always in reach (wrist menu). Head-locked: glued to view — avoid for menus; only tiny indicators. Diegetic UI is part of the world."
  },
  {
    id: "lec5-exit-tasks",
    track: "slides",
    deck: "Lec5",
    front: "Exit Q: Name the task — button, move chair, next room, settings. If hands drop?",
    back: "Button: system control (selection). Move chair: manipulation. Next room: travel. Settings: system control. If hand tracking drops: controllers (and gaze/pointer fallback) still work for the same actions."
  },
  {
    id: "lec5-exit-miss",
    track: "slides",
    deck: "Lec5",
    front: "Exit Q: Poke buttons 2 cm at 0.6 m — users miss. Two changes?",
    back: "Make them larger in angular size (bigger buttons / Meta ~22 mm+), and/or add spacing; or move to a better distance / switch frequent actions to ray or larger poke targets."
  },

  /* ========== SLIDES: Lec6 Immersive Environments and Performance ========== */
  {
    id: "lec6-key",
    track: "slides",
    deck: "Lec6",
    front: "Week 6 key message — what should you remember?",
    back: "Build a place (presence via scale, light, sound), not just a menu. Keep every frame on time at 72 Hz (~13.9 ms). Measure average FPS and the 1% low — stutter hides in the average."
  },
  {
    id: "lec6-slater",
    track: "slides",
    deck: "Lec6",
    front: "Place illusion vs plausibility (Slater)?",
    back: "Place illusion: “I am in this place” (tracking, stable FPS, correct scale, spatial sound). Plausibility: “this is really happening” (world reacts; rules/physics consistent; body present and under control)."
  },
  {
    id: "lec6-breaks",
    track: "slides",
    deck: "Lec6",
    front: "What breaks presence — four headings from the slides?",
    back: "Scale (wrong sizes/eye height), lighting (inconsistent light/no shadows → float), sound (silent room feels dead), frame rate (judder breaks presence and can sicken)."
  },
  {
    id: "lec6-scale",
    track: "slides",
    deck: "Lec6",
    front: "Scale rule for Unity VR scenes?",
    back: "1 unit = 1 meter. Use familiar real-sized objects (e.g. a sofa) as anchors. Eye height comes from tracking (~1.6 m standing). Check scale in the headset — desktop view hides it."
  },
  {
    id: "lec6-light",
    track: "slides",
    deck: "Lec6",
    front: "Real-time vs baked light on a mobile chip?",
    back: "Real-time: every frame; each shadowed light redraws the scene from the light. Baked: computed once into lightmaps — almost free at runtime for statics. Light probes light movers. Bake statics; keep ≤1 real-time light."
  },
  {
    id: "lec6-sound",
    track: "slides",
    deck: "Lec6",
    front: "Sound in space — three lecture tips?",
    back: "Sounds from places (Spatial Blend 1), a quiet ambient so the room isn’t dead (Blend 0), and a visual cue/caption for important sounds for players who can’t hear them."
  },
  {
    id: "lec6-fps",
    track: "slides",
    deck: "Lec6",
    front: "Average FPS vs 1% low — why both?",
    back: "Average over a fixed walkthrough shows if you keep ~72 at 72 Hz. 1% low is the slowest 1% of frames — an average of 72 can hide judder you feel. Measure on headset, change one thing, remeasure the same path."
  },
  {
    id: "lec6-fixes",
    track: "slides",
    deck: "Lec6",
    front: "Two performance fixes from the slides — and their costs?",
    back: "Shadows off (less GPU; objects may float). Render Scale 0.8 (fewer pixels; text softer). Every fix has a cost — write it next to the gain."
  },
  {
    id: "lec6-exit",
    track: "slides",
    deck: "Lec6",
    front: "Exit Q: Average ~71 FPS but moving things stutter toward the window — which number? What look for?",
    back: "The 1% low (or worst frames) shows the stutter. Look toward the window for GPU spikes: shadows, extra lights, overdraw, high-cost materials/particles — then change one thing and remeasure."
  }
];
