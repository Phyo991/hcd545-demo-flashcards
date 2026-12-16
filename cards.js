/* HCD-545 Demo Cards — content */
window.FLASHCARDS = [
  /* —— S1 Integrate VR Platforms —— */
  {
    id: "s1-webxr",
    deck: "S1",
    front: "What is WebXR?",
    back: "WebXR is a browser API for immersive VR/AR sessions. It lets a webpage enter an XR session, render stereo frames, and read headset/controller input without a native app install."
  },
  {
    id: "s1-issession",
    deck: "S1",
    front: "Why use isSessionSupported — not userAgent?",
    back: "isSessionSupported checks whether this browser/device can actually run an immersive-vr (or AR) session. User-agent sniffing lies across browsers and OS builds; capability detection is the reliable gate before showing Enter VR."
  },
  {
    id: "s1-dof",
    deck: "S1",
    front: "3DoF vs 6DoF — what’s the difference?",
    back: "3DoF tracks orientation only (yaw/pitch/roll) — you can look around but not walk in space. 6DoF adds position (x/y/z), so you can lean, duck, and move; that needs positional tracking."
  },
  {
    id: "s1-insideout",
    deck: "S1",
    front: "What is inside-out tracking?",
    back: "Cameras on the headset watch the room and compute pose — no external base stations required. Most consumer headsets and phone AR use this approach."
  },
  {
    id: "s1-controller-fallback",
    deck: "S1",
    front: "Controller leaves view — what happens / what’s the fallback?",
    back: "Inside-out systems lose accurate controller pose when cameras can’t see it. Fall back to the next input in the chain (hands, gaze, or screen pointer) so the user can still select."
  },
  {
    id: "s1-stereo",
    deck: "S1",
    front: "What is stereo rendering and why do we need it?",
    back: "Stereo means drawing a slightly different image for each eye so depth cues match real vision. Without it, the scene looks flat and immersion breaks in a headset."
  },
  {
    id: "s1-ipd",
    deck: "S1",
    front: "What is IPD, and what’s a typical range?",
    back: "IPD is interpupillary distance — the spacing between the eyes (and thus between stereo cameras). Typical adult range is about 55–70 mm; wrong IPD causes blur or strain."
  },
  {
    id: "s1-lenses",
    deck: "S1",
    front: "Why do VR headsets need lenses?",
    back: "Screens sit centimeters from the eyes. Lenses focus and warp the image so the display looks sharp and fills a wide field of view at that short distance."
  },
  {
    id: "s1-framebudget",
    deck: "S1",
    front: "What’s the frame budget at 72 Hz and at 60 Hz?",
    back: "At 72 Hz you have about 13.9 ms per frame; at 60 Hz about 16.7 ms. Missing that budget means late or dropped frames and discomfort."
  },
  {
    id: "s1-lateframe",
    deck: "S1",
    front: "What does a late frame look or feel like?",
    back: "Judder, stutter, or world lag when you turn your head. It feels wrong immediately — users get discomfort or cybersickness faster than with a steady frame rate."
  },
  {
    id: "s1-openxr",
    deck: "S1",
    front: "What is OpenXR and why mention it?",
    back: "OpenXR is a cross-vendor native API so one app can target many headsets. On the web we use WebXR; OpenXR is the parallel idea for native builds across Quest, PCVR, etc."
  },
  {
    id: "s1-inputorder",
    deck: "S1",
    front: "What’s the preferred input order?",
    back: "Controller → hands → gaze → pointer. Prefer the richest, most precise input available, then degrade gracefully when it isn’t."
  },

  /* —— S2 Design 3D UIs —— */
  {
    id: "s2-dwell",
    deck: "S2",
    front: "What is a gaze dwell timer?",
    back: "Selection fires after the user keeps looking at a target for a set time (e.g. 1–1.5 s). It replaces a click when you only have head gaze."
  },
  {
    id: "s2-rearm",
    deck: "S2",
    front: "What does reset / re-arm mean for gaze?",
    back: "After a selection, gaze input is disabled until the user looks away (or wait ends), then re-armed. That stops accidental double-fires on the same target."
  },
  {
    id: "s2-midas",
    deck: "S2",
    front: "What is the Midas touch problem — and the fix?",
    back: "Everything you look at gets selected unintentionally. Fix with dwell delay, re-arm after select, clear hover feedback, and generous inactive ‘safe’ zones."
  },
  {
    id: "s2-fitts",
    deck: "S2",
    front: "What does Fitts’s law say for VR targets?",
    back: "Time to hit a target rises with distance and falls with size. Make interactive objects large enough in visual angle and keep frequent targets easy to reach."
  },
  {
    id: "s2-targetsize",
    deck: "S2",
    front: "Target size for A1 — what’s the rule?",
    back: "Use angular size in degrees of visual angle. For A1, targets should be at least about 3° so gaze/dwell stays reliable on phone and headset."
  },
  {
    id: "s2-a11y",
    deck: "S2",
    front: "Name VR accessibility levers you should mention.",
    back: "Size (large targets), speed (adjustable dwell / locomotion), contrast, captions or audio alternatives, and a safe harbor / pause so users can rest without selecting."
  },
  {
    id: "s2-bowman",
    deck: "S2",
    front: "What are Bowman’s five interaction tasks?",
    back: "Selection, manipulation, travel, wayfinding, and system control. Frame your demo UI against these categories."
  },
  {
    id: "s2-norman",
    deck: "S2",
    front: "Norman: affordance, signifier, feedback, constraint — one line each?",
    back: "Affordance: what actions are possible. Signifier: cues that reveal them. Feedback: confirm what happened. Constraint: limit bad actions so the right path is obvious."
  },
  {
    id: "s2-poke-ray",
    deck: "S2",
    front: "Poke/grab vs ray — when, and where put menus?",
    back: "Poke or grab for objects within arm’s reach; use a ray for distant UI. Place menus in comfortable reach or at a stable mid-distance — not stuck to the far sky."
  },

  /* —— S3 Immersive Environments (A2) —— */
  {
    id: "s3-immersion-presence",
    deck: "S3",
    front: "Immersion vs presence?",
    back: "Immersion is the technical sensory wrap (stereo, tracking, FOV). Presence is the feeling of ‘being there.’ Strong immersion supports presence; presence is the subjective outcome."
  },
  {
    id: "s3-consistency",
    deck: "S3",
    front: "Why does consistency beat realism?",
    back: "Users forgive stylized worlds if physics, scale, lighting, and interaction rules stay consistent. Inconsistent ‘almost real’ breaks presence faster than a coherent simple look."
  },
  {
    id: "s3-illusions",
    deck: "S3",
    front: "Place illusion vs plausibility illusion?",
    back: "Place illusion: you feel you’re in a place. Plausibility: events there seem credible. Both support presence; one without the other feels broken."
  },
  {
    id: "s3-scale-light-sound",
    deck: "S3",
    front: "Why mention scale, lighting, shadows, and sound?",
    back: "Correct scale anchors the body; lighting and shadows ground objects in space; spatial sound sells distance and direction. Together they sell the place illusion."
  },
  {
    id: "s3-cybersickness",
    deck: "S3",
    front: "Cybersickness — comfort tools to name?",
    back: "Vignette on move, snap turn, teleport instead of smooth locomotion, and respect reduced-motion preferences. Keep frame rate stable to cut sensory conflict."
  },
  {
    id: "s3-fps",
    deck: "S3",
    front: "Average FPS vs 1% low — why both matter?",
    back: "Average FPS can look fine while rare spikes still hitch. 1% low (worst frames) shows stutter users feel; optimize for smooth lows, not just a high average."
  },

  /* —— My A1 project —— */
  {
    id: "a1-task",
    deck: "A1",
    front: "What’s the A1 size-check task flow?",
    back: "Gaze through Start → Ingenuity (0.49 m) → Hubble (13.2 m) → Webb sunshield (21.2×14.2 m) → Done. User compares real spacecraft scales in VR."
  },
  {
    id: "a1-url",
    deck: "A1",
    front: "What’s the live A1 URL?",
    back: "https://phyo991.github.io/hcd545-webxr/a1/ — open that in a WebXR-capable browser or phone for the demo."
  },
  {
    id: "a1-files",
    deck: "A1",
    front: "Which project files should you be able to name?",
    back: "my-interaction.js (go() flow), adapt.js (phoneBudget: PR=1, shadow 512, half sky), gaze.js (dwell/rearm), input.js (input chain), main.js (ENTER VR only after isSessionSupported)."
  },
  {
    id: "a1-phone",
    deck: "A1",
    front: "Phone performance claim for the demo?",
    back: "Target ≥30 fps stereo on phone; measured about ~60 fps on Android. Say the number you measured if asked."
  },
  {
    id: "a1-headset",
    deck: "A1",
    front: "What if they ask about headset testing?",
    back: "If you haven’t tested on a headset yet, say clearly: “not tested on headset.” Don’t invent a Quest result."
  },
  {
    id: "a1-2min",
    deck: "A1",
    front: "2-minute change ideas if they ask “what next?”",
    back: "Tune the dwell default time, or add another size-check target. Small, demo-safe tweaks that show you know the interaction loop."
  },
  {
    id: "a1-credits",
    deck: "A1",
    front: "Credits / data sourcing for A1?",
    back: "NASA models, self-hosted GLB files, no live API. Keeps the demo offline-safe and attribution clear."
  }
];
