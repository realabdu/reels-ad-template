# Reels ad template

Raw talking-head footage in, finished vertical ad out. Each ad is a HyperFrames project in `ads/<slug>/`, built by one shared engine.

**Asked to make or change an ad? Follow `.claude/skills/make-ad/SKILL.md` from the top.** Load the `hyperframes` skill before touching any composition.

```bash
node ad.mjs new <slug> <video>      # footage -> ads/<slug>/ with a captions-only cut (ingest, transcribe, draft config)
node ad.mjs build <slug>            # config.mjs -> index.html, captions, cues.txt
node ad.mjs hf <slug> <args...>     # any hyperframes command inside the ad: check --safe-zone reels, snapshot --review, preview --background
node ad.mjs render <slug> [draft]   # build + render to ads/<slug>/renders/<slug>-vN.mp4
node test.mjs                       # engine self-check
```

- `engine/gen.mjs`: the generator. `kit/`: shared stylesheet, motion helpers, board, fonts, sounds, logos (copied into each ad's `assets/` on build).
- `ads/<slug>/config.mjs`: everything about one ad (cuts, layout, captions, scenes, sounds). `ads/<slug>/compositions/sNN.html`: its hand-written scenes.
- `docs/LOOK.md`: the look and its rules. `docs/STICKERS.md`: drawings to reuse. `ads/ai-course/`: the worked example.
- Generated, never edited by hand and not in git: `index.html`, `compositions/captions.html`, `cues.txt`, `assets/`, `work/`, `renders/`.
- Footage is not in git. `config.mjs` records where it came from (`source`); `node ad.mjs new <slug> <video>` restores `assets/talk.mp4`.
