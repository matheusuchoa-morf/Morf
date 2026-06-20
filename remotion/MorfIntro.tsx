import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";

export const morfIntroSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
});

const RANK_ICONS = ["🌱", "📞", "💼", "🤝", "📊", "🏆", "👑"];

export const MorfIntro: React.FC<z.infer<typeof morfIntroSchema>> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Entrada do título com spring
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.6 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.6, 1]);
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Subtítulo aparece depois
  const subtitleOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [25, 45], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out no fim
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" }
  );

  // Brilho do fundo pulsando
  const glow = interpolate(Math.sin(frame / 10), [-1, 1], [0.25, 0.5]);

  return (
    <AbsoluteFill
      style={{
        background: "#0a0a0f",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Halo radial */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, rgba(124,58,237,${glow}) 0%, rgba(10,10,15,0) 60%)`,
        }}
      />

      {/* Ícones de rank desfilando */}
      <div
        style={{
          position: "absolute",
          top: 90,
          display: "flex",
          gap: 40,
          fontSize: 56,
        }}
      >
        {RANK_ICONS.map((icon, i) => {
          const appear = interpolate(
            frame,
            [50 + i * 6, 60 + i * 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return (
            <span key={i} style={{ opacity: appear, transform: `translateY(${(1 - appear) * 12}px)` }}>
              {icon}
            </span>
          );
        })}
      </div>

      <div
        style={{
          transform: `scale(${titleScale})`,
          opacity: titleOpacity,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 200,
            fontWeight: 800,
            margin: 0,
            background: "linear-gradient(90deg, #a78bfa, #7c3aed, #22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: -4,
          }}
        >
          {title}
        </h1>
      </div>

      <p
        style={{
          marginTop: 24,
          fontSize: 44,
          color: "#ededed",
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          textAlign: "center",
          maxWidth: 1100,
        }}
      >
        {subtitle}
      </p>
    </AbsoluteFill>
  );
};
