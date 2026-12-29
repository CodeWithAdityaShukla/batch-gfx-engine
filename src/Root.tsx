import { Composition } from "remotion";
import { ThumbnailCard } from "./ThumbnailCard";
import { BannerCard } from "./BannerCard";
import { ReleaseCard, ReleaseManifestProps } from "./ReleaseCard";

const defaultReleaseProps: ReleaseManifestProps = {
  repo: "batch-gfx-engine",
  version: "v0.1.0",
  commit_count: 1,
  counts_by_type: { feat: 1 },
  highlights: ["initial batch 2D thumbnail and banner generator"],
};

export const Root = () => {
  return (
    <>
      <Composition
        id="ThumbnailCard"
        component={ThumbnailCard}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          title: "Epic Roblox Win",
          badge: "NEW",
          accentColor: "#ff3b3b",
          bgColor: "#0b0f1a",
          bgImageUrl: "",
        }}
      />
      <Composition
        id="BannerCard"
        component={BannerCard}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          name: "GameHub Server",
          tagline: "Play. Create. Connect.",
          cta: "Join Now",
          accentColor: "#3b82f6",
          bgColor: "#0a0a0f",
          features: ["24/7 Uptime", "Custom Bots", "Active Community"],
        }}
      />
      <Composition
        id="ReleaseCard"
        component={ReleaseCard}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
        defaultProps={defaultReleaseProps}
      />
    </>
  );
};