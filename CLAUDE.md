# Video studio

Animated videos with ElevenLabs sound.

## Working style
- Keep replies short. Skip optional steps. Spend as few tokens as possible.
- ElevenLabs: one take per generation (`generations_count: 1`) unless asked for more.

## Defaults
- Narrator: "Christian - Warm Documentary Narrator", voice_id `KMLpM4tgKxYUlv81Ue0p`, model `eleven_v4`.
- Fonts: use the files in `assets/fonts/` (upload them to the animation as assets).
- Logos and reference images: `assets/`.

## Pipeline
1. Write the narration script and get it approved.
2. Generate the voice (one take). Use the word timings ElevenLabs returns to set each scene's length before animating.
3. Download the audio: `./scripts/fetch-audio.sh <url> <name>.mp3` (saves to `audio/`).
4. Make the animation, timed to the voice.
5. Final video, made here (never ask the user to export): Artifact `read` the film's `index.html`, `artifact-type/app.js`,
   `artifact-type/app.css`; ArtifactData `list` its `modules` with `out_dir`; then
   `node scripts/render-film.mjs <player-dir> <store-dir> <raw.mp4>` (~90 s per 30 s reel) and
   `./scripts/mix.sh <raw.mp4> audio/<voice>.mp3 out/<name>.mp4 0 0.6`. Send `out/<name>.mp4` with SendUserFile.
   Google fonts don't load here: the MP4 shows the fallback faces unless font files are in `assets/fonts/`.
- Transitions: `"enter":{"kind":"iris","dur":0.8}` on every scene after the first in `scenes.json`.

## Reels kit
- Vertical 1080x1920, cut-felt look: `kits/felt/base.css` + `kits/felt/shared.js` (hills, stars, ger, horse + rider, scrolling bands).
- Reels narrator: "George - Warm, Captivating Storyteller", voice_id `JBFqnCBsd6RMkjVDRZzb`.
- Scene code lives in `reels/<name>/`. Check it with `node scripts/check.mjs kits/felt/shared.js reels/<name>/scene-*.js`,
  wrap with `node scripts/doc.mjs <kind> <file> <out.json>` and write to the film with ArtifactData `file_path`.

## Films
- The Silver Tree (reel): https://claude.ai/artifact/2kQhFPf9XqHDrvu4X33Uun · voice `audio/reel1-silver-tree.mp3` (27.4 s), film 30 s.
- The Yam (reel): https://claude.ai/artifact/QwQKUMJC1TPBXAF9TSyUEy · voice `audio/reel2-yam.mp3` (24.5 s), film 27 s.
- The Lost Tomb (reel): https://claude.ai/artifact/GAmD6xihiSjQdR6FnoiX9Z · voice `audio/reel3-lost-tomb.mp3` (29.5 s), film 32 s.
- Colosseum Through Time: https://claude.ai/artifact/FB3NS1KoAL2LGxvcHsqWQS
  Voice: `audio/colosseum-voice.mp3` (16.3 s). Scenes 6 / 4 / 3 / 7 s, timed to it.
