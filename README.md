# Reels ad template

Raw talking-head footage in, finished vertical ad out: tight cut, word-by-word captions, and a hand-drawn graphic landing on every line.
Built on [HyperFrames](https://hyperframes.heygen.com) (HTML rendered to video).

![The look](docs/look.jpg)

## Make an ad

Open this folder in Claude Code (or any agent that reads `CLAUDE.md` / `AGENTS.md`) and say:

> Make an ad from ~/Downloads/my-video.mp4

The agent follows [`.claude/skills/make-ad/SKILL.md`](.claude/skills/make-ad/SKILL.md): it ingests the footage, cuts the pauses and flubs,
corrects the captions, plans one graphic per line, draws the scenes, checks and renders, and shows you each version for notes.

The first step runs without an agent and already gives a captions-only cut:

```bash
node ad.mjs new my-ad ~/Downloads/my-video.mp4    # ingest + transcribe + draft, about a minute
node ad.mjs render my-ad draft                    # ads/my-ad/renders/my-ad-v1.mp4
```

## What is automatic and what is not

| Step | Who |
| --- | --- |
| HDR to SDR, 30 fps, voice at -15 LUFS, landscape or portrait | `ad.mjs new` |
| Word-level transcript, pause detection, tight cut list, caption groups | `ad.mjs new` (a draft) |
| Removing flubs, fixing dialect and brand names, choosing highlights and layout changes | the agent, in `ads/<slug>/config.mjs` |
| The graphics (one scene per spoken idea) | the agent, in `ads/<slug>/compositions/`, from `docs/LOOK.md` and the drawings in `docs/STICKERS.md` |
| Footage layout, captions, sound placement, retiming when the cut changes | `engine/gen.mjs` |
| Lint, layout and safe-zone checks, frames to look at, render | `ad.mjs hf`, `ad.mjs render` |

## Layout of this repo

```
ad.mjs              the CLI: new, build, hf, render, diff, footage, lib, scene, timeline, lock
engine/gen.mjs      config.mjs -> index.html + captions + cue sheet
kit/                shared look: stylesheet, motion helpers, board, fonts, sounds, logos
docs/               LOOK.md (the rules), STICKERS.md (drawings to reuse), scene-template.html
ads/ai-course/      the worked example (57 s): config, shot list, 18 scenes, review notes
ads/<slug>/         one folder per ad
```

Footage and renders stay on your disk, not in git. To rebuild the example, restore its footage with
`node ad.mjs new ai-course <the raw video>` and run `node ad.mjs render ai-course`.

## Requirements

Node 20+, `ffmpeg`, and a whisper command for the transcript (`uv tool install mlx-whisper` on Apple Silicon; otherwise set `AD_WHISPER`
to any openai-whisper compatible command, for example `AD_WHISPER="whisper --model large-v3"`). HDR iPhone footage is converted with macOS's `avconvert`.

## Limits

- Captions and the kit are Arabic-first (right to left). Latin words and digits work inside Arabic lines.
- The graphics are drawn per ad by an agent; there is no fully unattended mode for them.
- No music bed by default.
