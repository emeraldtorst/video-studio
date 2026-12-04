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

## Map kit (animated maps)
- `kits/map/data.js` (dot-matrix world + empire extents, made by `kits/map/gen.mjs` from world-atlas), `kits/map/kit.js`
  (camera, era spread, Silk Road route, labels, word-by-word captions from `W.WORDS`), `kits/map/base.css`.
- A reel: `reels/<name>/scenes.src.js` (one `//@scene id` block per scene), `words.js` (ElevenLabs word timings), `score.js`.
- Final mix with sound effects: `node scripts/mix-fx.mjs raw.mp4 out/x.mp4 0.5 audio/voice.mp3@0@1 audio/sfx-boom.mp3@0@0.9 ...`.
  Effects on hand: `audio/sfx-boom.mp3`, `sfx-whoosh.mp3` (at each cut, -0.15 s), `sfx-gallop.mp3`.

## Fast path for a new reel (any kit)
1. Voice (George, 1 take) + any new SFX in parallel; type the word timings into `reels/<name>/words.js`.
2. `reels/<name>/`: `reel.json` (kit, palette, fonts, enter, scenes [id, dur, name, desc] cut on phrases), `scenes.src.js`,
   `score.js`, optional `shared.js`. Kits: `felt`, `map`, `zurag`; captions live in `kits/core/`.
3. `node scripts/build-reel.mjs reels/<name> <scratch>/store/<name>` (builds + smoke-tests), then render-film, then mix-fx
   (whoosh at each cut -0.15 s @0.4, ambience @0.3, voice @1, music 0.5). Check a 3-8 frame contact sheet, then send.
   Publishing to an animation page is optional (only if the user wants to edit it there).
- Zurag kit: `kits/zurag/` panorama 3240x1920 (old camp, herds and river, new camp), gers that pack/raise (`W.pack`),
  caravan along `W.carAt(T)`, story timings in the reel's `W.STORY`. Ambience: `audio/sfx-steppe.mp3`.

## Films
- Moving Home (zurag reel, not published to a page): `reels/moving-home`, voice `audio/reel5-moving-home.mp3` (26.6 s), film 29 s.
- The Silver Tree (reel): https://claude.ai/artifact/2kQhFPf9XqHDrvu4X33Uun · voice `audio/reel1-silver-tree.mp3` (27.4 s), film 30 s.
- The Yam (reel): https://claude.ai/artifact/QwQKUMJC1TPBXAF9TSyUEy · voice `audio/reel2-yam.mp3` (24.5 s), film 27 s.
- The Lost Tomb (reel): https://claude.ai/artifact/GAmD6xihiSjQdR6FnoiX9Z · voice `audio/reel3-lost-tomb.mp3` (29.5 s), film 32 s.
- The Largest Land Empire (map reel): https://claude.ai/artifact/ESnuzN39cn6m5rK9p6Q7gb · voice `audio/reel4-empire.mp3` (32.6 s), film 34.5 s.
- Colosseum Through Time: https://claude.ai/artifact/FB3NS1KoAL2LGxvcHsqWQS
  Voice: `audio/colosseum-voice.mp3` (16.3 s). Scenes 6 / 4 / 3 / 7 s, timed to it.

## Painted reels (fastest, best-looking)
- 5 images with creative_generate_image (gpt-image-2.5-sunburst gives 1280x720 landscape whatever the prompt says, so shots pan sideways).
- Download with the FULL content_url (signature covers every parameter). `reels/<name>/spec.json` + `words.json`, then
  `node scripts/kenburns.mjs reels/<name>/spec.json`, add a silent track, then mix-fx (voice @0 so captions stay in sync).
- Xanadu: `reels/xanadu`, images `assets/xanadu/`, voice `audio/reel6-xanadu.mp3` (20.5 s).
- Images from Google Flow (free, user account): only in a local session with Claude in Chrome. Open https://flow.google.com in the
  user's Chrome, pick Nano Banana Pro / 9:16, generate each prompt, download the PNGs into `assets/<reel>/`, then the same pipeline.
  Vertical 9:16 images need no sideways pan: use `"move":"center"` or a gentle push.
- DEFAULT STYLE (user, this session on): painted reels. Long reels: `scripts/autocap.mjs voice script.txt words.json` (no typed timings),
  shots start on a spoken `cue` phrase in spec.json (2 pans per image). Paper Gold: `reels/paper-money` (95 s, ~3.5 min render).
- 2.5D parallax: cut the subject out with ElevenLabs `birefnet-v2-bg-removal` (add the image to the flow with creative_add_flow_asset_node, then generate_image with connect_from; 30 credits), then
  `node scripts/parallax.mjs bg.png cut.png <sec> out.mp4 [xFrac] [bgShift] [fgShift] [fgZoom]`. Test: `out/parallax-test.mp4`.
- Living stills (no AI): `node scripts/fx.mjs in.mp4 out.mp4 <embers|dust|snow> [leak 0.35]` adds two depth layers of particles + a drifting
  warm light leak (blend in gbrp, not yuv). Apply after kenburns/parallax, before mix-fx. Test: `out/fx-embers-test.mp4`.
- Felt upgrade (Lost Tomb v2): fx.mjs snow 0.22 on the felt render + Cinzel drawtext captions + vignette + grain. WASD Engine is a
  Godot/Blender game-dev harness, not a free asset source for this pipeline.

## NEXT (user request, not started)
- New story in the Colosseum Through Time style: one fixed viewpoint, flat drawn SVG world, a landmark changing across centuries,
  year counter. Changes: all text centred at the BOTTOM-MIDDLE (above the Reels UI, about y 1250-1450 on 1080x1920; captions there
  too), and a distinctive font: bundle a font file in `assets/fonts/` (npm @fontsource/<family>, e.g. Cinzel Decorative, Marcellus,
  Uncial Antiqua) as a Motion asset so the render shows it. Reuse the Colosseum film code (shared.js `W.view`, era states) as the template.
  Suggested story: Karakorum from capital (1220) to ruins to Erdene Zuu monastery (1585) to today. Narration: George, 1 take.
