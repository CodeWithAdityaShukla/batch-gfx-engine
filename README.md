# batch-gfx-engine

Lightweight Remotion project for bulk 2D PNG generation. Renders 1280x720 YouTube thumbnails and 1920x1080 Discord/Stream banners using `npx remotion still` with `--concurrency=1` for low-RAM Windows machines.

## Setup

```bash
cd batch-gfx-engine
npm install
```

## JSON Schema (`data/batch_sample.json`)

Array of items:

```json
{
  "id": "unique_id",
  "type": "thumbnail" | "banner",
  "props": { ... }
}
```

**Thumbnail props:** `title`, `badge`, `accentColor`, `bgColor`, `bgImageUrl` (optional).

**Banner props:** `name`, `tagline`, `cta`, `accentColor`, `bgColor`, `features` (string[]).

## Batch Render

```bash
python scripts/batch_render.py
```

Outputs PNGs to `out/`. Temp props JSON files are cleaned up automatically.

## Manual Render

```bash
npx remotion still src/index.ts ThumbnailCard out/test.png --concurrency=1
npx remotion still src/index.ts BannerCard out/test2.png --concurrency=1
```
