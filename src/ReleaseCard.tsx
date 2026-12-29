import React from "react";
import { AbsoluteFill } from "remotion";

export type ReleaseManifestProps = {
  repo: string;
  version: string;
  commit_count: number;
  counts_by_type: Record<string, number>;
  highlights: string[];
};

export const ReleaseCard: React.FC<ReleaseManifestProps> = ({
  repo,
  version,
  commit_count,
  counts_by_type,
  highlights,
}) => {
  const breakdown = Object.entries(counts_by_type || {});

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0b1020 0%, #162238 100%)",
        color: "#f8fafc",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: 64,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            display: "inline-block",
            background: "#2563eb",
            padding: "8px 18px",
            borderRadius: 999,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {version}
        </div>
        <h1 style={{ fontSize: 64, margin: "24px 0 8px", letterSpacing: -1 }}>
          {repo}
        </h1>
        <div style={{ fontSize: 28, color: "#94a3b8" }}>
          {commit_count} {commit_count === 1 ? "commit" : "commits"} packaged
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {breakdown.map(([kind, count]) => (
          <div
            key={kind}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: 12,
              padding: "12px 20px",
              fontSize: 24,
            }}
          >
            <strong>{kind}</strong>: {count}
          </div>
        ))}
      </div>

      <div
        style={{
          background: "rgba(15, 23, 42, 0.72)",
          borderRadius: 16,
          padding: 28,
          border: "1px solid rgba(148, 163, 184, 0.2)",
        }}
      >
        <div style={{ fontSize: 22, color: "#93c5fd", marginBottom: 12 }}>
          Highlights
        </div>
        {(highlights || []).slice(0, 4).map((item, idx) => (
          <div key={idx} style={{ fontSize: 28, marginBottom: 8 }}>
            • {item}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};