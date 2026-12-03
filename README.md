# Glassy Dashboard V24

Pixel-matched recreation of the Code XR glass workspace, built with **Next.js 14 (App Router) · Tailwind CSS · Motion · GSAP**.

```bash
npm install
npm run dev        # http://localhost:3000
# http://localhost:3000/?intro=0  → skip the boot sequence
```

## Structure

```
app/
  layout.tsx            fonts (Inter + Instrument Serif), metadata
  page.tsx              mounts <AppShell />
  globals.css           glass surfaces, scene background, iris mask, sidebar tokens
components/
  AppShell.tsx          ★ master GSAP boot timeline + view switching
  intro/IntroLayer.tsx  curtain, logo tile, wordmark, progress line
  layout/Sidebar.tsx    rail ⇄ expanded sidebar, search pill with typewriter
  dashboard/            HeroCard, CalendarCard, StatCards, QuickActions, RevenueChart, ChannelDonut, DashboardView
  analytics/            AnalyticsView
  views/                PlaceholderView for pages not in the reference
  ui/                   LogoMark, Orb, Avatar, ScrambleNumber, Sparkline, PageHeader
lib/
  data.ts · nav.ts · icons.ts   content
  motion.ts                     Motion variants (page stagger, item entrance, exit blur)
  boot.tsx                      `ready` context shared by all animated components
```

## Who animates what

| Layer | Library | What |
|---|---|---|
| Boot sequence, iris reveal, logo flight, sidebar expand | GSAP timeline | `AppShell.tsx` |
| Number scramble, ring fill, avatar pop/float, sparklines, bars, donut | GSAP | per component, started when `ready` flips |
| Card entrances, page transitions (blur out/in), hover lift, segmented-control pill | Motion | `lib/motion.ts` variants + `layoutId` |

## Boot timeline (seconds)

| t | Event |
|---|---|
| 0.0–2.4 | Glow, logo strokes draw, CODE XR resolves with shimmer, progress line fills |
| 2.45 | Wordmark / subtitle / line leave |
| 2.7–3.7 | Logo tile shrinks and flies to the top-left of the sidebar |
| 2.75–4.45 | Feathered, blurred iris opens onto the dashboard |
| 3.1 | Cards stagger in · numbers scramble · ring fills · avatars pop |
| 5.6 | Sidebar expands from rail to full width, search pill types |

All timings live in `AppShell.tsx`.

## Customising

- **Background photo:** the reference sits in a 3D-rendered room. Drop your image in `public/` and set `--scene-image: url(/bg.jpg);` in `globals.css`.
- **Avatars:** initials gradients by default; swap `components/ui/Avatar.tsx` for `<img>` if you have photos.
- **Palette:** coral/clay tokens in `tailwind.config.ts`; glass surfaces in `globals.css`.
