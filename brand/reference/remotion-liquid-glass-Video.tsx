import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const CYAN = "#22d3ee";
const WHITE = "#ffffff";
const GREEN = "#25d366";
const RED = "#ed1c24";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// ---------------------------------------------------------------- font load
const useTajawal = () => {
  const [handle] = useState(() => delayRender("Loading Tajawal"));
  useEffect(() => {
    const face = new FontFace(
      "Tajawal",
      `url(${staticFile("fonts/Tajawal-ExtraBold.ttf")})`,
      { weight: "800" }
    );
    face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [handle]);
};

// ---------------------------------------------------------------- glass style
const glass: React.CSSProperties = {
  backdropFilter: "blur(18px) saturate(160%)",
  WebkitBackdropFilter: "blur(18px) saturate(160%)",
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))",
  border: "1px solid rgba(255,255,255,0.45)",
  borderRadius: 28,
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(255,255,255,0.08), 0 24px 48px rgba(0,0,0,0.35)",
};

const arText: React.CSSProperties = {
  fontFamily: "Tajawal",
  fontWeight: 800,
  color: WHITE,
  direction: "rtl",
  textAlign: "center",
  lineHeight: 1.25,
};

const ltrNum: React.CSSProperties = {
  direction: "ltr",
  unicodeBidi: "isolate",
};

// ---------------------------------------------------------------- background: LIVING HQ VIDEO (real MV 1.1 footage) + parallax glows
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  // slow parallax glows (move much slower than the footage / cards)
  const g1x = Math.sin(frame / 300) * 60;
  const g1y = Math.cos(frame / 380) * 50;
  const g2x = Math.cos(frame / 340) * 70;
  const g2y = Math.sin(frame / 290) * 55;
  return (
    <AbsoluteFill style={{ background: "#04182e", overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile("video/bg_v5.mp4")}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {/* v4: NO full-frame tint — footage shows at full brightness.
          Only two very subtle LOCAL edge gradients, behind the persistent
          brand row (top) and the caption / WhatsApp pill (bottom). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 430,
          background:
            "linear-gradient(180deg, rgba(4,22,44,0.20) 0%, rgba(4,22,44,0.08) 55%, transparent 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 620,
          background:
            "linear-gradient(0deg, rgba(4,22,44,0.26) 0%, rgba(4,22,44,0.10) 55%, transparent 100%)",
        }}
      />
      {/* parallax tint glows — reduced to near-invisible over the footage */}
      <div
        style={{
          position: "absolute",
          left: -260 + g1x,
          top: 240 + g1y,
          width: 860,
          height: 860,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34,211,238,0.05) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 480 + g2x,
          top: 1080 + g2y,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(20,184,166,0.04) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- persistent branding
const BrandRow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 18, stiffness: 130 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: 230,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        direction: "ltr",
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [-16, 0])}px)`,
      }}
    >
      {/* name plate — top-left */}
      <div
        style={{
          ...glass,
          borderRadius: 999,
          padding: "13px 30px",
          fontFamily: "Tajawal",
          fontWeight: 800,
          fontSize: 30,
          letterSpacing: 5,
          color: WHITE,
          direction: "ltr",
          whiteSpace: "nowrap",
        }}
      >
        HESHAM <span style={{ color: CYAN }}>KHALED</span>
      </div>
      {/* date chip — top-right */}
      <div
        style={{
          ...glass,
          borderRadius: 999,
          padding: "13px 30px",
          background:
            "linear-gradient(135deg, rgba(237,28,36,0.42), rgba(237,28,36,0.16))",
          border: "1px solid rgba(255,130,130,0.55)",
          ...arText,
          fontSize: 31,
          whiteSpace: "nowrap",
        }}
      >
        الخميس 3 ديسمبر 2026
      </div>
    </div>
  );
};

const PhoneGlyph: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5.2 3.8h3.4l1.4 4-1.9 1.7a12.5 12.5 0 0 0 6.4 6.4l1.7-1.9 4 1.4v3.4a1.9 1.9 0 0 1-2 2A16.8 16.8 0 0 1 3.3 5.8a1.9 1.9 0 0 1 1.9-2z"
      fill={GREEN}
    />
  </svg>
);

// persistent WhatsApp pill — bottom of safe zone; fades out when closing card takes over
const WhatsAppPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 10, fps, config: { damping: 16, stiffness: 150 } });
  const out = interpolate(frame, [648, 660], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1566,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(s, out),
        transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`,
      }}
    >
      <div
        style={{
          ...glass,
          borderRadius: 999,
          padding: "13px 34px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          background:
            "linear-gradient(135deg, rgba(37,211,102,0.30), rgba(37,211,102,0.10))",
          border: "1px solid rgba(120,255,180,0.5)",
        }}
      >
        <PhoneGlyph size={34} />
        <span style={{ ...arText, fontSize: 33 }}>واتساب</span>
        <span
          style={{
            fontFamily: "Tajawal",
            fontWeight: 800,
            fontSize: 40,
            color: WHITE,
            ...ltrNum,
            letterSpacing: 1,
          }}
        >
          01055585497
        </span>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- animated SVG icons (draw-in + pop)
const Icon: React.FC<{
  delay: number;
  size: number;
  children: React.ReactNode;
  color?: string;
}> = ({ delay, size, children, color = WHITE }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 170 } });
  const draw = interpolate(frame, [delay + 2, delay + 20], [1, 0], clamp);
  const kids = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    return React.cloneElement(child as React.ReactElement<any>, {
      pathLength: 1,
      style: { strokeDasharray: 1, strokeDashoffset: draw },
    });
  });
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: `scale(${s}) rotate(${interpolate(s, [0, 1], [-14, 0])}deg)`,
        opacity: Math.min(1, s * 1.8),
        flexShrink: 0,
      }}
    >
      {kids}
    </svg>
  );
};

const MapPinIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <path d="M12 21.2s-6.8-5.4-6.8-10.7a6.8 6.8 0 1 1 13.6 0c0 5.3-6.8 10.7-6.8 10.7z" />
    <circle cx="12" cy="10.4" r="2.6" />
  </Icon>
);

const CheckIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color="#4ade80">
    <circle cx="12" cy="12" r="8.6" />
    <path d="M8.4 12.3l2.4 2.4 4.8-5.2" />
  </Icon>
);

const KeyIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <circle cx="8" cy="15.8" r="4.4" />
    <path d="M11.2 12.6L19.8 4" />
    <path d="M15.6 8.4l3.1 3.1" />
    <path d="M18.2 5.8l2 2" />
  </Icon>
);

const RulerIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <path d="M3.2 16.8L16.8 3.2l4 4L7.2 20.8l-4-4z" />
    <path d="M8.2 15.8l1.6 1.6" />
    <path d="M11.2 12.8l1.6 1.6" />
    <path d="M14.2 9.8l1.6 1.6" />
  </Icon>
);

const BedIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <path d="M3 19.5v-9.5" />
    <path d="M3 15h18v4.5" />
    <path d="M3 17.2h18" />
    <circle cx="6.6" cy="12.2" r="1.7" />
    <path d="M9.6 15v-0.9a1.6 1.6 0 0 1 1.6-1.6h6.2A3.6 3.6 0 0 1 21 16.1" />
  </Icon>
);

const PercentIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <circle cx="7.2" cy="7.2" r="2.7" />
    <circle cx="16.8" cy="16.8" r="2.7" />
    <path d="M17.6 4.6L6.4 19.4" />
  </Icon>
);

const CalendarIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <rect x="3.6" y="5.4" width="16.8" height="15.4" rx="2.2" />
    <path d="M3.6 10.2h16.8" />
    <path d="M8.2 3.4v4" />
    <path d="M15.8 3.4v4" />
  </Icon>
);

const HomeIcon: React.FC<{ delay: number; size: number }> = ({ delay, size }) => (
  <Icon delay={delay} size={size} color={CYAN}>
    <path d="M4 11.2L12 4l8 7.2" />
    <path d="M6.2 9.6V20h11.6V9.6" />
    <path d="M10 20v-5h4v5" />
  </Icon>
);

// ---------------------------------------------------------------- motion helpers
const SceneT: React.FC<{
  from: number;
  to: number;
  children: React.ReactNode;
}> = ({ from, to, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - from,
    fps,
    config: { damping: 21, stiffness: 92, mass: 1.05 },
  });
  const enterO = interpolate(frame, [from, from + 10], [0, 1], clamp);
  const exitO = interpolate(frame, [to - 11, to], [1, 0], clamp);
  const exitY = interpolate(frame, [to - 11, to], [0, -26], clamp);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: Math.min(enterO, exitO),
        transform: `translateY(${interpolate(enter, [0, 1], [48, 0]) + exitY}px)`,
      }}
    >
      {children}
    </div>
  );
};

const SlideLine: React.FC<{
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  fromX?: number;
}> = ({ delay, children, style, fromX = 130 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 19, stiffness: 120 } });
  return (
    <div
      style={{
        transform: `translateX(${interpolate(s, [0, 1], [fromX, 0])}px)`,
        opacity: Math.min(1, s * 1.7),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const PopIn: React.FC<{
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 155 } });
  return (
    <div
      style={{
        transform: `scale(${s}) rotate(${interpolate(s, [0, 1], [-2.5, 0])}deg)`,
        opacity: Math.min(1, s * 1.7),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Float: React.FC<{
  seed: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ seed, children, style }) => {
  const frame = useCurrentFrame();
  const y = Math.sin((frame + seed) / 36) * 5;
  return <div style={{ transform: `translateY(${y}px)`, ...style }}>{children}</div>;
};

const Chip: React.FC<{
  children: React.ReactNode;
  fontSize?: number;
  icon?: React.ReactNode;
}> = ({ children, fontSize = 44, icon }) => (
  <div
    style={{
      ...glass,
      borderRadius: 999,
      padding: "15px 36px",
      display: "flex",
      alignItems: "center",
      gap: 16,
      direction: "rtl",
    }}
  >
    {icon}
    <span style={{ ...arText, fontSize, whiteSpace: "nowrap" }}>{children}</span>
  </div>
);

// Scene content wrapper: x 90..990, y 330..1420
const Safe: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 90, top: 330, width: 900, height: 1090 }}>
    {children}
  </div>
);

// ---------------------------------------------------------------- captions — WORD-LEVEL SYNC (v4)
// Frame = round((t_vo + 0.305) * 30). Phrase boundaries = waveform ground truth
// (ffmpeg silencedetect -33dB/-29dB on the take-1 VO; VO offset in mix = 0.305s,
// measured by cross-correlation). Intra-phrase onsets from RMS envelope analysis:
// «من» @ VO 2.22s -> f76; «أو» (25% split) @ VO 15.79s -> f483.
const CAPTIONS: Array<[number, number, string]> = [
  [9, 60, "لو قلتلك إنك ممكن تِسكن"],
  [60, 96, "في التجمع الخامس من بكرة الصبح؟"],
  [96, 126, "هتصدقني؟"],
  [126, 152, "بص على دي!"],
  [152, 178, "ماونتن فيو واحد واحد"],
  [178, 205, "شقق متشطبة على المفتاح"],
  [205, 235, "يعني مفيش استنى ولا تشطيب"],
  [235, 286, "تدخل بعفشك وتسكن على طول"],
  [286, 329, "مية وأربعين متر"],
  [329, 380, "تلات أوض نوم"],
  [380, 416, "بستاشر مليون وخمسمية وتسعين ألف جنيه"],
  [416, 446, "والمفاجأة؟"],
  [446, 483, "هتدفع مقدم عشرة في المية بس"],
  [483, 533, "أو خمسة وعشرين في المية"],
  [533, 619, "وتقسط الباقي على تمن سنين"],
  [619, 660, "براحتك خالص"],
  [660, 720, "بيتك جاهز"],
  [720, 810, "إنت اللي مستني إيه؟"],
];

const Caption: React.FC<{ text: string; from: number; to: number }> = ({ text, from, to }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - from, fps, config: { damping: 18, stiffness: 170 } });
  const out = interpolate(frame, [to - 4, to], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: 1440,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(s * 1.6, out),
        transform: `translateY(${interpolate(s, [0, 1], [18, 0])}px)`,
      }}
    >
      <div
        style={{
          ...glass,
          borderRadius: 40,
          padding: "13px 34px",
          ...arText,
          fontSize: 38,
          lineHeight: 1.35,
          maxWidth: 870,
        }}
      >
        {text}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- counters
const Counter: React.FC<{
  from: number;
  dur: number;
  to: number;
  style?: React.CSSProperties;
}> = ({ from, dur, to, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [from, from + dur], [0, 1], clamp);
  const eased = Easing.out(Easing.exp)(p);
  const v = p >= 1 ? to : Math.round(eased * to);
  return (
    <span style={{ ...ltrNum, ...style }}>{v.toLocaleString("en-US")}</span>
  );
};

// ---------------------------------------------------------------- Scene 1 — hook (phrases A/B/C)
const Scene1: React.FC = () => {
  return (
    <SceneT from={0} to={152}>
      <Safe>
        <div style={{ marginTop: 130, display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
          <SlideLine delay={9}>
            <div style={{ ...arText, fontSize: 60, opacity: 0.95 }}>لو قلتلك إنك ممكن تِسكن</div>
          </SlideLine>
          <SlideLine delay={60}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, direction: "rtl" }}>
              <MapPinIcon delay={60} size={64} />
              <div style={{ ...arText, fontSize: 94, whiteSpace: "nowrap" }}>
                في <span style={{ color: CYAN }}>التجمع الخامس</span>
              </div>
            </div>
          </SlideLine>
          <SlideLine delay={76}>
            <div style={{ ...arText, fontSize: 96 }}>من بكرة الصبح؟</div>
          </SlideLine>
          <PopIn delay={96} style={{ marginTop: 74 }}>
            <Chip fontSize={56}>هتصدقني؟</Chip>
          </PopIn>
          <SlideLine delay={125} style={{ marginTop: 56 }}>
            <div
              style={{
                ...arText,
                fontSize: 74,
                color: CYAN,
                textShadow: "0 0 34px rgba(34,211,238,0.55)",
              }}
            >
              بص على دي!
            </div>
          </SlideLine>
        </div>
      </Safe>
    </SceneT>
  );
};

// ---------------------------------------------------------------- Scene 2 — project card, bilingual (phrases D/E/F/G)
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 152, fps, config: { damping: 19, stiffness: 105 } });
  return (
    <SceneT from={146} to={290}>
      <Safe>
        <Float seed={11}>
          <div
            style={{
              marginTop: 120,
              transform: `scale(${interpolate(s, [0, 1], [0.88, 1])})`,
              opacity: Math.min(1, s * 1.6),
            }}
          >
            <div style={{ ...glass, padding: "56px 40px 50px" }}>
              <SlideLine delay={154}>
                <div style={{ ...arText, fontSize: 112 }}>
                  ماونتن فيو{" "}
                  <span style={{ color: CYAN, ...ltrNum }}>1.1</span>
                </div>
              </SlideLine>
              <SlideLine delay={160}>
                <div
                  style={{
                    textAlign: "center",
                    fontFamily: "Tajawal",
                    fontWeight: 800,
                    fontSize: 47,
                    letterSpacing: 7,
                    color: "rgba(255,255,255,0.92)",
                    direction: "ltr",
                    marginTop: 14,
                  }}
                >
                  MOUNTAIN VIEW <span style={{ color: CYAN }}>1.1</span>
                </div>
              </SlideLine>
              <div
                style={{
                  height: 1,
                  margin: "36px 70px 0",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
                }}
              />
              <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 38, direction: "rtl", flexWrap: "wrap" }}>
                <PopIn delay={158}>
                  <Chip icon={<CheckIcon delay={158} size={40} />}>استلام فوري</Chip>
                </PopIn>
                <PopIn delay={178}>
                  <Chip icon={<HomeIcon delay={178} size={40} />}>متشطبة على المفتاح</Chip>
                </PopIn>
              </div>
              <SlideLine delay={235} style={{ marginTop: 44 }}>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, direction: "rtl" }}>
                  <KeyIcon delay={235} size={52} />
                  <div style={{ ...arText, fontSize: 50 }}>تدخل بعفشك وتسكن على طول</div>
                </div>
              </SlideLine>
            </div>
          </div>
        </Float>
      </Safe>
    </SceneT>
  );
};

// ---------------------------------------------------------------- Scene 3 — unit + price (phrases H/I/J)
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 286, fps, config: { damping: 19, stiffness: 105 } });
  return (
    <SceneT from={283} to={418}>
      <Safe>
        <Float seed={47}>
          <div
            style={{
              marginTop: 130,
              transform: `scale(${interpolate(s, [0, 1], [0.88, 1])})`,
              opacity: Math.min(1, s * 1.6),
            }}
          >
            <div style={{ ...glass, padding: "54px 40px 50px" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: 44, direction: "rtl" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <RulerIcon delay={286} size={62} />
                  <div style={{ ...arText, fontSize: 80, whiteSpace: "nowrap" }}>
                    <Counter from={286} dur={21} to={140} style={{ fontSize: 104 }} /> متر
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <BedIcon delay={329} size={62} />
                  <PopIn delay={329}>
                    <div style={{ ...arText, fontSize: 80, whiteSpace: "nowrap" }}>
                      <span style={{ ...ltrNum, fontSize: 104 }}>3</span> أوض نوم
                    </div>
                  </PopIn>
                </div>
              </div>
              <div
                style={{
                  height: 1,
                  margin: "38px 60px",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
                }}
              />
              <SlideLine delay={380}>
                <div style={{ ...arText, fontSize: 52, opacity: 0.92 }}>السعر الإجمالي</div>
              </SlideLine>
              <SlideLine delay={382}>
                <div style={{ ...arText, fontSize: 92, marginTop: 6 }}>
                  <Counter from={380} dur={31} to={16590000} style={{ color: CYAN, fontSize: 104 }} /> جنيه
                </div>
              </SlideLine>
            </div>
          </div>
        </Float>
      </Safe>
    </SceneT>
  );
};

// ---------------------------------------------------------------- Scene 4 — payment (phrases K/L/M/N/O)
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const barPct = interpolate(frame, [540, 615], [0, 100], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <SceneT from={412} to={660}>
      <Safe>
        <div style={{ marginTop: 90, display: "flex", flexDirection: "column", alignItems: "center", gap: 38 }}>
          <PopIn delay={416}>
            <div style={{ ...arText, fontSize: 78 }}>
              والمفاجأة؟ <span style={{ color: CYAN }}>المقدم صغير</span>
            </div>
          </PopIn>
          <div style={{ display: "flex", gap: 26, direction: "rtl", marginTop: 8 }}>
            <PopIn delay={446}>
              <div style={{ ...glass, padding: "40px 26px", width: 398, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <PercentIcon delay={446} size={58} />
                <div style={{ ...arText, fontSize: 52 }}>مقدم</div>
                <div style={{ ...arText, fontSize: 108, color: CYAN, ...ltrNum }}>10%</div>
              </div>
            </PopIn>
            <PopIn delay={483}>
              <div style={{ ...glass, padding: "40px 26px", width: 398, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <PercentIcon delay={483} size={58} />
                <div style={{ ...arText, fontSize: 52 }}>أو مقدم</div>
                <div style={{ ...arText, fontSize: 108, color: CYAN, ...ltrNum }}>25%</div>
              </div>
            </PopIn>
          </div>
          <PopIn delay={533} style={{ width: 826 }}>
            <div style={{ ...glass, padding: "36px 44px 42px" }}>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, direction: "rtl" }}>
                <CalendarIcon delay={533} size={56} />
                <div style={{ ...arText, fontSize: 60 }}>
                  تقسيط على <span style={{ color: CYAN, ...ltrNum }}>8</span> سنين
                </div>
              </div>
              <div
                style={{
                  marginTop: 26,
                  height: 26,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.35)",
                  overflow: "hidden",
                  direction: "ltr",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${barPct}%`,
                    borderRadius: 999,
                    background: `linear-gradient(90deg, #0ea5e9, ${CYAN})`,
                    boxShadow: "0 0 18px rgba(34,211,238,0.7)",
                  }}
                />
              </div>
            </div>
          </PopIn>
          <SlideLine delay={619}>
            <div style={{ ...arText, fontSize: 56, opacity: 0.95 }}>
              براحتك <span style={{ color: CYAN }}>خالص</span>
            </div>
          </SlideLine>
        </div>
      </Safe>
    </SceneT>
  );
};

// ---------------------------------------------------------------- Scene 5 — closing (phrases P/Q)
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 660, fps, config: { damping: 19, stiffness: 105 } });
  const endFade = interpolate(frame, [800, 810], [1, 0.25], clamp);
  return (
    <SceneT from={654} to={812}>
      <Safe>
        <Float seed={83}>
          <div
            style={{
              marginTop: 150,
              transform: `scale(${interpolate(s, [0, 1], [0.88, 1])})`,
              opacity: Math.min(1, s * 1.6) * endFade,
            }}
          >
            <div style={{ ...glass, padding: "62px 40px 56px" }}>
              <SlideLine delay={660}>
                <div style={{ ...arText, fontSize: 118 }}>
                  بيتك <span style={{ color: CYAN }}>جاهز</span>
                </div>
              </SlideLine>
              <SlideLine delay={720}>
                <div style={{ ...arText, fontSize: 58, marginTop: 20, opacity: 0.96 }}>
                  إنت اللي مستني إيه؟
                </div>
              </SlideLine>
              <PopIn delay={726} style={{ display: "flex", justifyContent: "center", marginTop: 54 }}>
                <div
                  style={{
                    ...glass,
                    borderRadius: 999,
                    padding: "22px 48px",
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    background:
                      "linear-gradient(135deg, rgba(37,211,102,0.38), rgba(37,211,102,0.13))",
                    border: "1px solid rgba(120,255,180,0.55)",
                  }}
                >
                  <PhoneGlyph size={52} />
                  <span style={{ ...arText, fontSize: 48 }}>واتساب</span>
                  <span
                    style={{
                      fontFamily: "Tajawal",
                      fontWeight: 800,
                      fontSize: 64,
                      color: WHITE,
                      ...ltrNum,
                      letterSpacing: 1,
                    }}
                  >
                    01055585497
                  </span>
                </div>
              </PopIn>
              <SlideLine delay={734}>
                <div style={{ ...arText, fontSize: 42, marginTop: 46, opacity: 0.9 }}>
                  ماونتن فيو <span style={{ ...ltrNum }}>1.1</span> • التجمع الخامس
                </div>
              </SlideLine>
            </div>
          </div>
        </Float>
      </Safe>
    </SceneT>
  );
};

// ---------------------------------------------------------------- main
export const LiquidGlassVideo: React.FC = () => {
  useTajawal();
  return (
    <AbsoluteFill style={{ fontFamily: "Tajawal" }}>
      <Background />
      <Scene1 />
      <Scene2 />
      <Scene3 />
      <Scene4 />
      <Scene5 />
      <BrandRow />
      <WhatsAppPill />
      {CAPTIONS.map(([from, to, text], i) => (
        <Caption key={i} from={from} to={to} text={text} />
      ))}
    </AbsoluteFill>
  );
};
