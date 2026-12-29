import { AbsoluteFill } from "remotion";

export type BannerProps = {
  name: string;
  tagline: string;
  cta: string;
  accentColor: string;
  bgColor: string;
  features: string[];
};

export const BannerCard = ({ name, tagline, cta, accentColor, bgColor, features }: BannerProps) => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(120deg, ${bgColor}, ${bgColor}cc)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#fff",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05), transparent 50%)",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
        <div
          style={{
            width: 12,
            height: 60,
            background: accentColor,
            borderRadius: 6,
          }}
        />
        <h1
          style={{
            fontSize: 88,
            fontWeight: 900,
            margin: 0,
            letterSpacing: -1,
          }}
        >
          {name}
        </h1>
      </div>
      <p
        style={{
          fontSize: 40,
          fontWeight: 500,
          margin: "0 0 40px 32px",
          opacity: 0.85,
        }}
      >
        {tagline}
      </p>
      <div style={{ display: "flex", gap: 20, marginLeft: 32, marginBottom: 60 }}>
        {features.map((f, i) => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: `1px solid ${accentColor}55`,
              borderRadius: 12,
              padding: "14px 28px",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {f}
          </div>
        ))}
      </div>
      <div
        style={{
          marginLeft: 32,
          display: "inline-block",
          alignSelf: "flex-start",
          background: accentColor,
          color: "#fff",
          fontWeight: 800,
          fontSize: 32,
          padding: "16px 44px",
          borderRadius: 12,
          boxShadow: `0 6px 24px ${accentColor}55`,
        }}
      >
        {cta}
      </div>
    </AbsoluteFill>
  );
};
