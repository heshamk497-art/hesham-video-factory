# Video Factory Library — tools + brand, one home

Everything our video production uses lives here: the **tools** we build with
(researched on GitHub daily — most-starred, genuinely maintained, license-checked)
and the **brand kit** that keeps every video unmistakably Hesham's.
If it isn't in this library, it doesn't go in a video.

## Brand rules — the law for every video

1. **Draw only from this library.** Components, fonts, SFX, templates and style specs come from here — nothing ad-hoc, so the brand image and rhythm stay consistent across every video.
2. **Format:** 1080×1920, 30fps, strict safe zones — all text fully inside the frame.
3. **Background:** real footage of the exact project, alive from second 0 — 4K or Full HD minimum *effective* resolution after the portrait crop, bright natural colours, **no dimming overlay**, **no faces**, **no third-party logos**.
4. **Motion language:** spacious and cinematic — text and graphics *travel through space* with depth. A static page with cards swapping in place is banned.
5. **Sound:** **no silence anywhere** — a continuous, tasty SFX/music bed under everything; SFX from the approved palette only (`brand/sfx/`), synced to every on-screen event.
6. **Script:** the fixed template (`brand/script-template.md`) — hook → location → prices + payment → features → offer → CTA. VO matches the on-screen text word-by-word, and both match the picture at every moment. Duration is flexible when the explanation needs it.
7. **Persistent branding:** HESHAM KHALED name plate + WhatsApp pill (01055585497) on every real-estate video, the whole video.
8. **Tazkira is a separate brand** (black / white / gold, watermark «Tazkira • تذكِرة») — never mix it with the real-estate identity.

Full specs: **[brand/brand-kit.md](brand/brand-kit.md)** · script template: [brand/script-template.md](brand/script-template.md)

## Brand kit — `brand/`
- `brand-kit.md` — colours, Liquid Glass spec, name plate, WhatsApp pill, Design-A news style, Tazkira identity, SFX palette, voice rules
- `fonts/` — Tajawal ExtraBold (the one font for real-estate video + news)
- `sfx/` — approved palette: whoosh, pop, impact, click, riser
- `tazkira/` — Tazkira logo and identity assets
- `reference/` — the approved production code these specs were taken from (Remotion Liquid Glass component, news-card builder, Tazkira v13 build)

## Tools — researched on GitHub, adopted deliberately
- `motion/` — Remotion components, easing, kinetic typography
- `sfx/` — sound libraries and audio tooling (beds, mixing, loudness, no-silence)
- `captions/` — word-level / karaoke captioning
- `quality/` — upscaling, colour, footage processing
- `blender/` — addons and bpy tooling for the Tazkira series
- `tools/` — downloaders and pipeline utilities

_(Tool entries are added by the daily GitHub research sweep: name, URL, verified star count, license, what it does for our pipeline, adopt/skip verdict.)_

### Adopted 2026-12-10 (sweep of 2026-12-10)
- **`quality/video-qa/` — [iamaanahmad/agents-video-editing-skills `video-qa`](https://github.com/iamaanahmad/agents-video-editing-skills)** — repo 16 stars, pushed 2026-12-07, **MIT**. **ADOPTED — vendored subset (`SKILL.md` + `scripts/probe.py` + `LICENSE-MIT`, see `quality/video-qa/README.md`).** Automated pre-delivery QA for every render: `probe.py` (ffprobe, stdlib-only, exit 1 on failure) checks resolution/fps/codecs/pixel format/faststart against expectations; the skill adds contact-sheet review, black-frame / silence / frozen-frame detectors, and loudness via `ebur128` (target −14 LUFS, true peak ≤ −1 dBTP). This codifies the end-to-end review rule — run on every master and every platform version (1080×1920, 30 fps) before anything goes to Hesham or a platform. The rest of that repo (FFmpeg/Remotion/moviepy/captions/voiceover skills) overlaps the pipeline already adopted here, so only `video-qa` was taken.

### SFX pool expanded 2026-12-10 (Hesham: «عايز انمي الموشن جرافيك والسوند افيكت في المكتبه»)
- **`sfx/whoosh/` (9), `sfx/impact/` (9), `sfx/pop-click/` (10), `sfx/riser/` (6), `sfx/success-cash/` (9), `sfx/tick-count/` (6), `sfx/stings/` (2), `sfx/ambient-beds/` (5)** — 56 new files, 14.3 MB, curated by visual event from the adopted CC0 pool [Robj1925/free-sfx-library](https://github.com/Robj1925/free-sfx-library): one-shots from **sfx-kit (Wyzowl, CC0 1.0)** — 51 WAVs, 48 kHz pcm_s24le (whoosh fast/medium/slow × hard/soft, deep/heavy/medium/light impacts, boom + sub-drop for the hook second, pops/clicks for icons, 1s/2s risers + fallers for discount drops, money register/coins + success chimes for offer beats, countup ticks for animated counters, 2 end-card sting candidates) — and 5 beds from **soundkit (CC0 1.0 audio)** for the no-silence rule. Every file SHA256-verified against the upstream catalog, ffprobe-checked, `volumedetect` max −20.5…−1.5 dB (none silent/corrupt). Library total now 73 one-shots + 7 beds. Docs + pick-by-event table: `sfx/README.md`; per-file provenance: `sfx/manifest-2026-12-10.json`. Stings join `brand/sfx/` only after Hesham picks one. Excluded as before: no-license packs (GFXER/sfx-library, amramer522/rensei-sfx-pack) and the game-y lavender/plinkfx bulk — clean motion-graphics sources only.

### Motion components adopted 2026-12-10 (Hesham approved vendoring external MIT subsets)
- **`motion/remocn/` — [Remocn/remocn](https://github.com/Remocn/remocn)** — 2,150 stars, pushed 2026-12-06, **MIT** (LICENSE read verbatim). **ADOPTED — curated subset (27 of 792 components + 8 shared helpers, 160 files, 1.2 MB; see `motion/remocn/README.md`).** Frame-deterministic Remotion components picked for offer videos: counters (`rolling-number`, `counter-reveal`, `combo-counter`, `number-wheel`, `compact-stat`, `stat-sequence`), text reveal (`caption-word-pop`, `staggered-fade-up`, `mask-reveal-up`, `blur-out-up`, `kinetic-morph-text`, `spotlight-text`), transitions (`whip-pan`, `zoom-blur`, `fade-through`, `iris-wipe`, `slide-doors`, `wave-wipe`), comparison/spec (`versus-split`, `spec-sheet`, `area-compare`, `feature-trio`, `check-list`, `pricing-reveal`, `price-slate` — built for the «سراي ولا تاج؟» series), charts (`animated-bar-chart`, `spring-bars`). Helpers vendored under `lib/` (frame-rate, glide, timeline, caption-core, stop-motion, gsh, handwrite, shader-grain-gradient). Adaptation on use: remap `@/lib/remocn/*` imports, swap google-fonts loads for Tajawal ExtraBold, npm deps only inside the video project (`remotion`, `@remotion/google-fonts`, `@remotion/captions`, `@remotion/transitions`, `@paper-design/shaders-react` per component).
- **`motion/rough-notation/` — [rough-stuff/rough-notation](https://github.com/rough-stuff/rough-notation)** — 9,779 stars, **MIT**. **ADOPTED — full `src/` (4 TypeScript files).** Hand-drawn underline/box/circle/highlight/strike-through around the down-payment or discount number, synced to the Omda VO beat + pop/impact SFX; strike-through suits pre-discount prices. Adaptation: upstream drives animation by browser time — in Remotion, take the path generation from `render.ts` and drive SVG `strokeDashoffset` from `useCurrentFrame()` with a fixed seed (see `motion/rough-notation/README.md`).
- **`motion/tabler-icons/` — [tabler/tabler-icons](https://github.com/tabler/tabler-icons)** — 22,991 stars, pushed 2026-12-10, **MIT**. **ADOPTED — 44 curated outline SVGs** (home/building/key/map-pin/discount/calendar/phone/brand-whatsapp/trending-up/bed/bath/ruler/elevator/swimming/trees/car/shield-check/coin/cash/percentage…) for spec/feature rows on Liquid Glass cards, one consistent stroke style. New icons come from this source only, added here with the README updated.
- **`motion/simplex-noise/` — [jwagner/simplex-noise.js](https://github.com/jwagner/simplex-noise.js)** — 1,857 stars, **MIT**. **ADOPTED — single zero-dependency `simplex-noise.ts`.** Organic drift for particles, Liquid Glass glows and camera/text micro-motion. Adaptation: pass a fixed-seed PRNG (never default `Math.random`) and feed frame-derived time as a noise coordinate for deterministic renders.
- Skipped in this sweep: `GovinduSasanka/opus-motion-library` (63 stars, MIT, ~97 MB) — low-star bulk library overlapping Remocn's frame-deterministic components; not vendored. `av/remotion-bits` (no license), `lucide` (NOASSERTION — Tabler MIT preferred), `barvian/number-flow` (browser-timed web component), general motion engines (`motion`, `react-spring`, `anime` — wall-clock, overlap Remotion `spring()`/`interpolate()`), `tsparticles` (covered by shorts-kit), `lottie-web` (no licensed real-estate Lottie assets), `vivus` (stale 2022), `recharts`/`visx` (web chart libs; Remocn video-native charts preferred).

### Documented 2026-12-10 — vendored 2026-12-06, previously unlisted in this index
- **`motion/short-form-video/`, `motion/caption-animation/`, `motion/countdown-video/`, `motion/lower-thirds/` — [iart-ai/tiktok-video-skills](https://github.com/iart-ai/tiktok-video-skills)** — 49 stars, pushed 2026-12-08, **MIT**. **ADOPTED 2026-12-06 (vendored: 4 `SKILL.md` + references + `LICENSE-MIT` each; promo footers stripped).** `short-form-video`: hook → retention → loop grammar for 9:16; `caption-animation`: word-timed karaoke captions, per-word pop, active-word highlight, 9:16 safe areas; `countdown-video`: frame-accurate drift-free timers with digit flip/roll — our animated counters (prices, 50% discount); `lower-thirds`: name-tag / speaker overlays. Verified 2026-12-10: all four `SKILL.md` files still byte-identical to upstream **except `lower-thirds`, which upstream now marks Deprecated** — local copy updated to the upstream text. Its maintained successor is [iart-ai/lower-thirds-skills](https://github.com/iart-ai/lower-thirds-skills) (2 stars, MIT, pushed 2026-11-11) — **skip**: stale, and transparent WebM/ProRes lower thirds are not needed; our name plate is baked in Remotion.
- **`motion/kinetic-typography/` — [iart-ai/kinetic-typography-skills](https://github.com/iart-ai/kinetic-typography-skills)** — 53 stars, pushed 2026-12-08, **MIT**. **ADOPTED 2026-12-06 (vendored: `SKILL.md` + `references/reveal-recipes.md` + `LICENSE-MIT`; promo footer stripped).** Beat-synced kinetic type: reveal by line/word/char, stagger, variable-font weight, text on path — in CSS/GSAP/Framer Motion/Remotion. Verified 2026-12-10: `SKILL.md` byte-identical to upstream; reference file differs only by the stripped promo footer.

### Updates to earlier entries (verified 2026-12-10)
- `remotion-dev/skills` — now **9,081 stars** (was 9,038), pushed still 2026-12-07 — no new skill, still 15 skills.
- `bilalgursen/liquid-glass` — now **4,196 stars** (was 2,874, +46% in a day), pushed 2026-12-09, MIT. Still **EVALUATE**: the jump is virality, not a glass-core change — recent commits are UI components (Button Group reveal, Header, Slider `lensScale`), not the glass card. Design inspiration only, as before.
- `Upscayl` — now **54,113 stars** (was 54,058), pushed 2026-12-10, AGPL-3.0. Still the live image-upscale path.
- `0kzh/glisse` — now 2,447 stars (was 2,414), pushed 2026-12-01. Unchanged verdict.
- `howznguyen/shorts-kit` — now 237 stars (was 236), pushed 2026-11-26. Unchanged.
- `tensorforger/ComfyUI-Steppe` — now 216 stars (was 210), pushed 2026-12-08. Still **watch**.
- `fahniazz/claude-shorts-skills` — now 636 stars (was 626), pushed 2026-12-08. Still **skip** (cartoon/Minecraft style).
- `weihdong/liquid-glass` — now 66 stars (was 69), pushed 2026-12-07. Unchanged verdict (reference only).
- `kaomei/explainer-video` — now 191 stars (was 142), pushed 2026-12-06. Still trial-reels-only reference.
- `michaelrubloff/splat-walkthrough` — now 147 stars (was 128), pushed 2026-12-10 (vidqa + setup fixes). Still **watch** — needs a splat scan of the actual place, which we don't have.
- `dmitrykurash/vhs-productions` — now 139 stars (was 119), pushed 2026-12-07. Still **skip** (VHS aesthetic).
- `sakuraoxo-clio/weiyu-vibevideo-skills` — now 459 stars (was 357), pushed 2026-12-05, license field still NOASSERTION (description claims CC BY-NC-SA 4.0). Still **skip** (non-commercial).
- `seldin-puce/framescale` — still 13 stars, pushed 2026-11-04. Still **watch**. Video2x unchanged (23,045★, pushed 2026-03-07). open-captions unchanged (0★, pushed 2026-11-29). free-sfx-library unchanged (0★, pushed 2026-12-07).

### Checked 2026-12-10 — skipped / watch
- `SyedBahjat/claude-stickman-shorts` (42 stars, MIT, pushed 2026-11-09) — **watch**: Claude Code skill that writes/animates/voices/renders 2D stick-figure "You Decide" story shorts in Remotion with word-by-word captions, SFX and music, and clones the format of any video shown. Stick figures are Tazkira-adjacent, but Tazkira is Blender-built on its own fixed template and this is story content (zombie survival etc.), not reminders. Note only.
- `ZuanCrisp/Motion-Agent-AI-Agents` (1 star, MIT, created 2026-11-21) — **skip**: meta-repo pointing at 19 iart-ai packs; the on-topic packs are already vendored here directly (tiktok-video-skills, kinetic-typography-skills).
- `artdoesstuff/MASL` (1 star, GPL-3.0, pushed 2026-12-06) — **skip**: a new deterministic motion-graphics scripting language for music videos/kinetic typography — a whole new language to learn, tiny, GPL; our Remotion pipeline covers the need.
- `GFXER/sfx-library` (2 stars, NO-LICENSE, pushed 2026-11-30) — **skip**: Claude Code skill with 1,199 SFX sorted by role with a pick table per visual event — interesting idea, but no license; our adopted CC0 free-sfx-library covers the pool.
- `sagarku03/ShortVideo` (3 stars, MIT, pushed 2026-12-10) — **skip**: FFmpeg/Pillow engine for faceless 2D comic "What-If" shorts — AI comic style, not our real-footage style.
- `wonderwhy-er/BlogBuster` (3 stars, MIT) — **skip**: articles → cinematic narrated videos; not our pipeline.
- `hwhw3195/sfx-database` (1 star, MIT) — **skip**: local SFX browser app; our CC0 pool + skill already cover fetching.
- Blender add-ons — **nothing new worth adopting**: new since 2026-12-01 are a stocking preset (RE silk), a game-engine exporter, hair tools, a SAM3 splat segmenter and a texture packer — none serve motion-graphics/text work or the Tazkira stick-figure style.
- Liquid-glass search otherwise: Bilibili redesign extension, macOS wallpaper/compressor apps, gradient-background designer — not video tools.

### Adopted 2026-12-09 (sweep of 2026-12-09)
- **`motion/explainer-video/` — [kaomei/explainer-video](https://github.com/kaomei/explainer-video)** — 142 stars, 33 forks, created 2026-12-06, **MIT**. **ADOPTED as reference (vendored subset: SKILL.md + 2 style docs + LICENSE).** 100 deterministic Three.js/WebGL/Canvas motion-graphics templates rendered locally to 1080p MP4, $0 API cost, neural TTS, procedural Foley SFX, -14 LUFS mastering, word-level captions — and every template reframes natively for **9:16**. Purpose in our pipeline: **trial reels only** (value-first motion-graphic explainers — market explainers, price comparisons). Two styles map directly: `wealth-scale-skyscraper` (amounts as physical 3D scale — fits "كاش vs تقسيط" / price-tier comparisons) and `liquid-glass-manifesto` (a Liquid Glass style in our own brand language). Offer videos stay Remotion + real footage; Omda stays the VO (engine TTS is English-first). Full repo stays upstream; see `motion/explainer-video/README.md`.
- **`motion/liquid-glass-sdf/` — [weihdong/liquid-glass](https://github.com/weihdong/liquid-glass)** — 69 stars, pushed 2026-12-07, **MIT**. **EVALUATE — reference only (vendored single-file `index.html` + LICENSE).** Zero-dependency GLSL SDF optical Liquid Glass engine: real refraction (spherical bevel, lens magnification, Fresnel, RGB dispersion), 60–120 FPS — optically more honest than the blur/displacement approximations in `bilalgursen/liquid-glass` and `0kzh/glisse`. Study material for making our Remotion glass cards look like actual glass; WebGL2 headless-render test needed before any video use. Live demo: https://liquidglass.085410.xyz

### Updates to earlier entries (verified 2026-12-09)
- `remotion-dev/skills` — now **9,038 stars** (was 8,985), pushed 2026-12-07 — only a template commit since 2026-12-05, no new skill. Still 15 skills.
- `bilalgursen/liquid-glass` — now **2,874 stars** (was 2,670), pushed 2026-12-08, MIT. Still **EVALUATE** — no new commits on the glass core.
- `Upscayl` — now **54,058 stars** (was 53,997), pushed 2026-12-08, AGPL-3.0. Still the live image-upscale path.
- `0kzh/glisse` — now 2,414 stars (was 2,389), pushed 2026-12-01. Unchanged verdict.
- `howznguyen/shorts-kit` — now 236 stars (was 235), pushed 2026-11-26. Unchanged.
- `tensorforger/ComfyUI-Steppe` — now 210 stars (was 189), pushed 2026-12-08. Still **watch** (generative detail risks the real-footage rule).
- `fahniazz/claude-shorts-skills` — now 626 stars (was 612), pushed 2026-12-08. Still **skip** (cartoon/Minecraft style).
- `VaneAi888/dinggao-ui` — now 43 stars (was 29), pushed 2026-12-05. Still **skip**: license field still NOASSERTION.
- `seldin-puce/framescale` — now 13 stars (was 12). Still **watch**. Watch-list caption tools unchanged (ai-video-captions 79★, remotion-captioneer 20★, dynamic-captions 9★). Video2x unchanged (23,031★, pushed 2026-03-07). free-sfx-library unchanged (0★, pushed 2026-12-07). oneclip unchanged (8★, pushed 2026-12-07). video-studio unchanged (0★, pushed 2026-12-02).

### Checked 2026-12-09 — skipped / watch
- `michaelrubloff/splat-walkthrough` (128 stars, Apache-2.0, pushed 2026-12-09) — **watch**: skill that turns a Gaussian splat scan of a real place into a phone-shot-style walkthrough video. Real-estate-relevant in principle, but it needs a splat scan of the actual place — which we don't have (Hesham doesn't film on location; we source footage). Revisit only if a developer supplies a splat of a project.
- `muhammad-hassan-ahmad/scriptreel` (9 stars, MIT, pushed 2026-12-08) — **watch**: script → promo/sale videos, local, AI voiceover, word-synced captions. Tiny and overlaps the Remotion + Omda + shorts-kit pipeline we already run.
- `craftlab-ai/skillcraft` (6 stars, MIT, pushed 2026-12-07) — **skip**: AI-generated 9:16 narrated explainers with word-synced captions — AI visuals, not our real-footage style; tiny.
- `Weinssy/short-video-agent-kit` (2 stars, MIT, pushed 2026-11-29) — **watch**: agent skills + 60fps Remotion stickman-papercut starter for 9:16 shorts. Stickman is Tazkira-adjacent, but Tazkira is Blender-built with its own template; note only.
- `sushant049/easyclip` (2 stars, MIT) — **skip**: long-video → vertical-clips skill, overlaps the already-watched oneclip.
- `playlikemen/roblox-reels-skill` (16 stars, MIT) — **skip**: Roblox/cartoon story reels, style mismatch.
- `naxci1-ai/SedefVSR` (1 star) — **skip**: no license; AI video upscaler (diffusion, NVIDIA GPU).
- `jamesjiang8280/ComfyUI-SeedVR2-MLX` (0 stars, MIT) — **skip**: SeedVR2 super-resolution for ComfyUI on Apple Silicon — wrong hardware stack here, generative detail risk.
- `amramer522/rensei-sfx-pack` (0 stars, 4,146 files) — **skip**: no license.
- `dmitrykurash/vhs-productions` (119 stars, MIT) — **skip**: 69 analogue VHS/CRT filters — wrong aesthetic for our clean Liquid Glass style.
- Blender add-ons — **nothing new worth adopting**: new since 2026-12-01 are hair tools, game importers, a SAM3 splat segmenter and a texture packer — none serve motion-graphics/text work or the Tazkira stick-figure style.
- Liquid-glass search otherwise: desktop shells / WeChat hacks / Dynamic Island apps — not video tools.

### Adopted 2026-12-08 (sweep of 2026-12-08)
- **`motion/shorts-kit/` — [howznguyen/shorts-kit](https://github.com/howznguyen/shorts-kit)** — 235 stars, 74 forks, pushed 2026-11-26, **MIT**. **ADOPTED — vendored subset (137 files, ~940 KB).** Agent-driven Remotion pipeline for narrated vertical shorts, proven on a real channel (~120k views best video in 2 months). Vendored: all 10 skills, SOUL.md + the 10 `docs/soul/` rule sections + `thresholds.json`, all 20 storytelling flows, 2 lessons, `making-a-video.md`, the 4 promo-craft docs, ~50 curated shot recipes (sfx/camera/opening/transition/typography/rhythm/effects/data/outro/ui-entrance/interaction — the ones that fit real-estate offer videos), and the Remotion caption/audio/frame components (Captions, SlotWord, StrikeReplace, DigitRoll, SafeZones, SafeCheck…) as reference with their shared-module closure. The flows map onto our videos (three-reasons, side-by-side plans, late price reveal, location journey — see `motion/shorts-kit/README.md`). Our brand rules override the kit where they conflict (Arabic VO, fixed template, Liquid Glass, real footage only). Upstream `docs/shots/` holds ~170 recipes total; we took the fitting half.
- **`captions/` — [raqami-sa/open-captions](https://github.com/raqami-sa/open-captions)** — 0 stars (released 2026-11-29, v0.2.0), **MIT**. **ADOPTED as reference (tool, not vendored).** Free browser app: local Whisper transcription (WebGPU), animated word-by-word captions in 5 styles, **correct Arabic/RTL rendering with Tajawal bundled** (our font), safe-area guide for 9:16, exports MP4/SRT/VTT/ASS with word-level karaoke timing. Nothing leaves the device. Use as a quick captioning/QA tool for existing footage; the Remotion pipeline stays our main caption path. Live demo: https://raqami-sa.github.io/open-captions/

### Updates to earlier entries (verified 2026-12-08)
- `remotion-dev/skills` — now **8,985 stars** (was 8,912), pushed 2026-12-07 — only a template commit since 2026-12-05, no new skill. Still 15 skills.
- `bilalgursen/liquid-glass` — now **2,670 stars** (was 2,004, +33% in a day), pushed 2026-12-08, MIT. Still **EVALUATE**: recent commits are a Date Reel demo component, not the glass-card core — design inspiration only.
- `Upscayl` — now **53,997 stars** (was 53,913), pushed 2026-12-08, AGPL-3.0. Still the live image-upscale path.
- `0kzh/glisse` — now 2,389 stars (was 2,311), pushed 2026-12-01. Unchanged verdict.
- `Robj1925/free-sfx-library` — unchanged (0 stars, pushed 2026-12-07). Watch-list caption tools unchanged (ai-video-captions 79★, remotion-captioneer 20★, dynamic-captions 9★).

### Checked 2026-12-08 — skipped / watch
- `fahniazz/claude-shorts-skills` (612 stars, MIT, pushed 2026-12-08) — **skip**: 3D cartoon + Minecraft story shorts rendered with three.js in Remotion, proven views (1.8M best) — but the style is cartoon/Minecraft, not our real-footage real-estate style. Its word-synced captions skill overlaps what the official remotion-captions pipeline + shorts-kit already cover.
- `Make-Games-Initiative/video-studio` (0 stars, MIT, created 2026-12-02) — **watch**: Rust/wgpu JSON-driven vertical-video renderer with word-level captions, shader transitions, whisper.cpp alignment. An alternative engine, not a complement to Remotion; needs Rust + GPU + building from source. Revisit if it matures.
- `janmm97/oneclip` (8 stars, MIT, pushed 2026-12-07) — **watch**: local-first AI clipper (long video → captioned vertical shorts, Remotion/FFmpeg render). Needs the external One CLI + Jev scoring service. Possible future use for mining hooks from long developer footage; our build-from-script workflow doesn't need it today.
- `tensorforger/ComfyUI-Steppe` (189 stars, MIT, pushed 2026-12-08) — **watch**: generative latent upscaler for ComfyUI (2×/4× image + video, frame interpolation). Generative = hallucinated detail, which risks our real-footage rule; Video2x stays the video-upscale fallback.
- `seldin-puce/framescale` (12 stars, GPL-3.0) — **watch**: free AI video upscaler/enhancer (4K, denoise, interpolation). Tiny; another Video2x alternative.
- `sakuraoxo-clio/weiyu-vibevideo-skills` (357 stars, created 2026-12-05) — **skip**: license is CC BY-NC-SA 4.0, commercial use forbidden — not usable for our commercial videos.
- `VaneAi888/dinggao-ui` (29 stars) — **skip**: "12 zero-dependency WebGL2 liquid glass UI finals" but license field is NOASSERTION despite an MIT claim in the description — unclear license, do not adopt until clarified.
- `CloudNinjaDev/ai-shorts-studio` (8 stars, MIT) + `nqcthedev/ai-video-factory` (0 stars, MIT) — **skip**: JSON/topic → AI-image + neural-voice shorts; AI-generated visuals, not our real-footage style.
- `krechkry/bombo-library` (0 stars, CC0-1.0, pushed 2026-12-03) — **skip**: CC0 music/SFX pool already aggregated by our adopted free-sfx-library.
- Blender add-ons — **nothing new worth adopting**: `linknimiball1974/ai-texture-forge` (684 stars, MIT — AI PBR textures; Tazkira is minimalist stick figures, no textures needed), `baitouwuya/any-hair` (125 stars — hair groom), rest are hair/Unreal/game tools. None serve motion-graphics/text or the Tazkira style.

### Adopted 2026-12-07 (sweep of 2026-12-07)
- **`sfx/free-sfx-library/` — [Robj1925/free-sfx-library](https://github.com/Robj1925/free-sfx-library)** — 0 stars (brand-new, pushed 2026-12-07), **CC0-1.0**, 7,863 files, catalog with SHA256, 13 license-checked sources. **ADOPTED — the SFX pool.** Curated subset vendored here: 9 trimmed cc0-motion WAVs, the 6-file barty motion-graphics kit (click/impact/pop/riser/tick/whoosh = our palette), 2 CC0 music beds for the no-silence rule, plus the upstream `free-sfx` skill for fetching more on demand. Full library browsable at https://robj1925.github.io/free-sfx-library/ — do NOT clone the 2 GB repo; fetch single files.
- **`captions/remotion-captions.md` — [remotion-dev/skills `remotion-captions`](https://github.com/remotion-dev/skills)** — repo 8,912 stars, updated 2026-12-07. **ADOPTED as reference.** Official word-level caption pipeline: local Whisper transcription (`@remotion/whisper-webgpu`) → `Caption` JSON with word `startMs`/`endMs` → Basic Captions element. Underlying packages MIT (`@remotion/captions` v4.0.548); the skills repo itself has no LICENSE file, so its text is summarised here, not copied. This is the maintained answer to our frame-accurate VO/text sync rule.
- **`quality/` — [Upscayl](https://github.com/upscayl/upscayl)** — 53,913 stars, pushed 2026-12-06, **AGPL-3.0**. **ADOPTED as reference (tool, not vendored).** Free, actively maintained image upscaler GUI (Real-ESRGAN models) for stills and covers. Use as a desktop tool; AGPL only matters if we modify/redistribute it, which we don't. Real-ESRGAN itself is stale (last push 2024-08) — Upscayl is the live path. For video upscaling, Video2x (23,013 stars, AGPL-3.0, pushed 2026-03) is the fallback; not adopted yet.
- **`motion/` — [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)** — 2,004 stars, pushed 2026-12-06, **MIT**. **EVALUATE — reference only.** React 19 + WebGL2 glass controls (GlassCard with `live` moving backdrops is closest to our video glass cards). Our Remotion glass is custom-built; this is design inspiration for refraction behaviour, not a drop-in — WebGL2 in headless render needs a render test first. Alternative: [0kzh/glisse](https://github.com/0kzh/glisse) (2,311 stars, MIT, iOS 26 Liquid Glass for the web).

### Checked 2026-12-07 — skipped
- `reactvideoeditor/remotion-templates` (312 stars, "Free Remotion Effects & Animations") — **skip**: no license, stale since 2026-04.
- `etjimenez05/reel-sfx-skill` (Reels SFX skill, pushed 2026-12-06) — **skip**: no license; the idea is covered by our adopted free-sfx-library + skill.
- Blender add-ons — **nothing new worth adopting**: top recent addons are GIS, Unreal export, texture layers (Ucupaint), VRM — none serve motion-graphics/text work or the Tazkira stick-figure style.
- Small caption tools (`nicolaigaina/ai-video-captions` 78★, `neutral-Stage/remotion-captioneer` 20★, `reedodev/dynamic-captions` 9★) — **watch, not adopted**: all MIT and on-topic, but tiny/new; the official remotion-captions pipeline above covers the need.
