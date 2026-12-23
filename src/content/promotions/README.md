# Offers / promotions

Each folder here is one offer shown on the homepage. No code changes are needed.

| File               | Shown where                                                        |
| ------------------ | ------------------------------------------------------------------ |
| `promo.md`         | Settings (below). Required.                                        |
| `image.jpg`        | Homepage hero, in place of the clinic logo, for as long as the offer runs. Clicking it goes to `link`. Portrait or square works best. |
| `video.mp4`        | Optional. Shown in the hero instead of the image: plays silently on loop with a Sound button; clicking it goes to `link`. Landscape (16:9) works best. |
| `video-poster.jpg` | Optional still frame shown before the video starts playing.        |

Supply an image, a video, or both; if both are present the video is used (`.png`/`.webp` images and `.webm` video also work).

## promo.md

```markdown
---
title: "Special Consultation Offer – Consultation at ₹51 only"
showUntil: "2026-12-31"
showFrom: "2026-12-20"
link: "#booking"
---
```

- `title` – used as the accessible description of the image or video (screen readers, search engines).
- `showUntil` – last day the offer is shown (inclusive, India time). After that it disappears
  automatically and the hero goes back to the clinic logo. Required.
- `showFrom` – optional first day to show it. Leave it out to show it straight away.
- `link` – where clicking goes. Defaults to the booking form (`#booking`).

If two offers are live at the same time, the one ending soonest is shown.
Expired offer folders can be deleted whenever convenient.

Tip: keep videos short and small (a few MB). To make a video start playing before it has fully
downloaded: `ffmpeg -i in.mp4 -c copy -movflags +faststart video.mp4`
