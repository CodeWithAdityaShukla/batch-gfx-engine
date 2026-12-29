import { AbsoluteFill } from "remotion";

export type ThumbnailProps = {
  title: string;
  badge: string;
  accentColor: string;
  bgColor: string;
  bgImageUrl?: string;
};

export const ThumbnailCard = ({ title, badge, accentColor, bgColor, bgImageUrl }: ThumbnailProps) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 70% 30%, ${accentColor}22, transparent 60%), linear-gradient(135deg, ${bgColor}, ${bgColor}dd)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {bgImageUrl ? (
        <img
          src={bgImageUrl}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.25,
            filter: "brightness(0.6)",
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <div
        style={{
          display: "inline-block",
          alignSelf: "flex-start",
          background: accentColor,
          color: "#fff",
          fontWeight: 900,
          fontSize: 34,
          padding: "8px 22px",
          borderRadius: 999,
          letterSpacing: 1,
          marginBottom: 24,
          boxShadow: `0 4px 20px ${accentColor}66`,
        }}
      >
        {badge}
      </div>
      <h1
        style={{
          color: "#fff",
          fontSize: 96,
          fontWeight: 900,
          lineHeight: 1.05,
          margin: 0,
          textShadow: "0 4px 24px rgba(0,0,0,0.8)",
          maxWidth: 1100,
          borderLeft: `8px solid ${accentColor}`,
          paddingLeft: 24,
        }}
      >
        {title}
      </h1>
    </AbsoluteFill>
  );
};
