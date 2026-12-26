# Portfolio project report

Made on 27 December 2026 during the clean-up.

## What it is
A single-page personal website. Entry point: `app/page.tsx`. Content: `lib/portfolio-data.ts`.

## State
- **It cannot be built on this computer now.** The packages in `node_modules` are incomplete (367 of 458 have missing files), so `next build` stopped before and after the clean-up. Run `npm install` to repair it.
- After the clean-up, every import in the pages still points to an existing file, and both files that the page links to (`Jehan_CV.pdf`, `jehan-profile.jpeg`) exist. The page was not opened in a browser.
- There are no automated tests.
- `next.config.mjs` ignores TypeScript errors during builds, so a broken page can still be published.

## Removed on 27 December 2026
`TextType` and `Waves` (component and style files), `GlassIcons.css`, and nine template pictures in `public/`. No page used them.

## Kept, for the owner to decide
- `components/SplashCursor.tsx` is an empty file and is not used (an uncommitted change).
- 120 deleted files in Git are not committed yet (an earlier clean-up).
- Two lock files: `package-lock.json` and `pnpm-lock.yaml`. Keep the one for the tool you use.
- Packages that no file imports: `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `postprocessing`, `framer-motion`, `@tsparticles/react`, `@tsparticles/slim`. Remove them with `npm uninstall`, then build.
- Not used by the page: `Jehan-B-Resume.pdf` (a different CV), `jehan-profile.jpg`, two showcase pictures and the icons.

**Size:** 0.564 GB before and after; 14 files removed.
