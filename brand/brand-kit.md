# Brand Kit — the fixed identity (do not improvise)

This is the single source of truth for how Hesham's videos look, sound and read.
Every value below was extracted from the production code that Hesham approved
(`brand/reference/` holds copies of that code). If a job needs something that
is not in this library, stop and extend the library — never invent on the spot.

---

## 1. Real-estate identity — «Hesham Khaled»

### Colours
| Role | Value | Notes |
|---|---|---|
| Accent / keyword highlight | `#22d3ee` (cyan) | highlighted words, icons, "KHALED" in the name plate |
| Text | `#ffffff` | on glass / footage |
| WhatsApp green | `#25d366` | pill tint + phone glyph |
| Red | `#ed1c24` | date chip, offers, urgency |
| Base navy (fallback bg) | `#04182e` | only behind footage, never a dimming overlay |

### Font
- **Tajawal ExtraBold (weight 800)** for ALL Arabic text and numbers, videos and news cards.
  File: `brand/fonts/Tajawal-ExtraBold.ttf` (load via FontFace in Remotion, as in the reference component).
- Arabic text style: `direction: rtl`, line-height 1.25. Numbers/phone: `direction: ltr; unicode-bidi: isolate` so digit order never flips.

### Liquid Glass card (exact production spec)
```css
backdrop-filter: blur(18px) saturate(160%);
background: linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06));
border: 1px solid rgba(255,255,255,0.45);
border-radius: 28px;            /* pills: 999px */
box-shadow: inset 0 1px 0 rgba(255,255,255,0.65),
            inset 0 -1px 0 rgba(255,255,255,0.08),
            0 24px 48px rgba(0,0,0,0.35);
```
Source of truth: `brand/reference/remotion-liquid-glass-Video.tsx` (the approved MV 1.1 component).

### Name plate — persistent, every real-estate video
- Glass pill (radius 999, padding 13px 30px), **top-left of the safe zone**, on screen the whole video.
- Text: `HESHAM ` in white + `KHALED` in cyan `#22d3ee` — Tajawal 800, 30px, letter-spacing 5, LTR.

### WhatsApp pill — persistent, every real-estate video
- Glass pill (radius 999, padding 13px 34px), **bottom of the safe zone** (top ≈ 1566 in the 1080×1920 frame), springs in at frame 10; fades out only when the closing card takes over.
- Green treatment: background `linear-gradient(135deg, rgba(37,211,102,0.30), rgba(37,211,102,0.10))`, border `1px solid rgba(120,255,180,0.5)`.
- Contents: phone glyph in `#25d366` (34px) + «واتساب» (Tajawal 800, 33px) + **01055585497** (Tajawal 800, 40px, LTR-isolated).
- Link form: https://wa.me/201055585497
- ⚠️ 01055585497 is the ONLY number that may ever appear in content. Hesham's private Facebook-account number must never be published.

### Date chip
- Red glass pill, top-right: background `linear-gradient(135deg, rgba(237,28,36,0.42), rgba(237,28,36,0.16))`, border `1px solid rgba(255,130,130,0.55)`, today's date in Arabic (e.g. «الخميس 3 ديسمبر 2026»), Tajawal 800, 31px.

### Accounts (confirmed by Hesham, 2026-12-05)
- Facebook: profile «Hesham Khaled» + «Venchi Real Estate» Page (only these two — other Pages are out of scope)
- TikTok: @xheshamsaifx (display name MR.X — leave as-is, his decision)
- Instagram: hesham_khaled_seif
- YouTube: «Hesham Khaled» — @HeshamKhaledRealEstate

---

## 2. News cards — Design A (profile only, never in groups)

- Full-bleed, attention-grabbing **web photo** matching the topic (rule since 2026-12-03 — not restricted to his photos).
- Red angular frame, RED = (237, 28, 36): top bar with notch, corner blocks, bottom bar.
- Name plate top-left: red side bar + `HESHAM` white / `KHALED` yellow (255, 214, 0).
- Headline: **Tajawal ExtraBold**, white with a yellow keyword and red bar; auto-fit to width. **Never use "!" in a headline** (renders as tofu).
- Date chip: red pill, top-right, today's date in Arabic.
- Bottom strip: `WhatsApp: 01055585497`.
- Every number in a headline must be verified from two independent sources, cited in the caption.
- Builder: `~/workspace/news_cards/build_card.py` (copy in `brand/reference/news-build_card.py`).

---

## 3. Tazkira identity — «تذكِرة | Tazkira» (SEPARATE brand — never mix with real estate)

- Pure **black** background; **white** stick figures (245, 245, 245) with round-joint strokes.
- **Gold (255, 205, 110)** is reserved: the Quran verse, the divine light, the watermark dot. Nothing else is gold.
- Font: **Noto Naskh Arabic Bold** with diacritics — verse 64px, beat lines up to 96px, source line 52px. Latin in DejaVu Sans.
- **Watermark on every frame:** «Tazkira • تذكِرة» centred at y = 1745 — "Tazkira" in grey (168, 168, 175), gold dot, «تذكِرة» in light grey (190, 190, 196), Naskh 46px.
- Logo: `brand/tazkira/tazkira_logo.png`. Page name «تذكِرة | Tazkira», first-choice IG username `tazkira.ar`, bio «تذكِرة قصيرة من القرآن والسنة 🤍 بأسلوب بسيط يوصل للقلب ابعتها لحد بتحبه».
- Format: 1080×1920, ~20s, 3 beats, one visual metaphor, one short Arabic line per beat, **no voiceover**, calm ambient music + SFX tied to each visual event.
- Caption formula: reflective question + «send it to someone you love» + follow prompt + hashtags. Publish window 12:00–13:00 Cairo.
- Reference build: `brand/reference/tazkira-build13.py` (v13 «الرضا»).

---

## 4. Approved SFX palette

In `brand/sfx/` — the soft palette approved in the MV 1.1 production:
**whoosh · pop · impact · click · riser** (.wav).
Rules: SFX synced to every on-screen event (card entrances, counters, transitions); soft, never harsh; **no silence anywhere** — a continuous SFX/music bed runs under the whole video (hard rule, 2026-12-05). New sounds join the palette only by being added here.

## 5. Voice

- **Omda** (ElevenLabs, model eleven_v3) is THE voice for real-estate videos. No other voice without Hesham's say-so.
- Scripts written **phonetically** in spontaneous Egyptian Masri: numbers spelled as pronounced, light tashkeel on ambiguous words, short sentences, line-break pacing. Extra curiosity in the hook, extra liveliness in delivery.

## 6. Script template

Fixed for every real-estate video, any property type (compound / apartment / villa) — same system and style, different words:
**HOOK → LOCATION → PRICES + PAYMENT → FEATURES → OFFER → CTA (WhatsApp)**
Full text: `brand/script-template.md`. Never invent prices/areas/features — missing data is written [المعلومة مطلوبة].
