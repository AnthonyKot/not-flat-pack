# NOT FLAT-PACK

An original illustrated web manual for assembling **Bicycle No. 1**: one frame, two wheels, and an unreasonable number of tiny rings.

**Live site:** https://anthonykot.github.io/not-flat-pack/  
**Exploded canvas:** https://anthonykot.github.io/not-flat-pack/#explode

This is an artistic project, not mechanical guidance. It does not validate component compatibility, torque, or roadworthiness. Real component instructions and professional inspection always take precedence.

Pushing `main` builds the Vite site and deploys it with GitHub Pages (see `.github/workflows/deploy-pages.yml`).

## Run locally

```powershell
npm install
npm run dev
```

The production build is a fully static site and uses hash navigation, so it can be deployed to GitHub Pages, Netlify, Cloudflare Pages, or any ordinary static host.

```powershell
npm run build
npm run preview
```

## Checks

```powershell
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## How the manual framework works

The content model lives separately from the interface and illustrations:

- `src/manuals/bicycle.ts` contains the parts, tools, captions, safety notices, and ordered steps.
- `src/manuals/types.ts` defines the reusable manual contract.
- `src/illustrations/Diagram.tsx` maps each diagram identifier to a composed SVG scene.
- `src/manuals/validate.ts` rejects broken references, duplicate identifiers, and missing illustrations.

Every manual step references component and tool IDs from the inventory. The same data renders the interactive experience and the print layout.

## Add Manual No. 2

1. Create another `Manual` object with a unique slug, its complete inventory, tools, and ordered steps.
2. Build its diagrams from the shared SVG primitives or add new primitives where the visual vocabulary genuinely expands.
3. Register every step's diagram identifier in the diagram registry.
4. Run `validateManual()` against the new content and add a validation test proving every inventoried part is used.
5. Add the manual to a future manual selector. Bicycle No. 1 is intentionally the only issue in this first release.

## Visual and naming note

The project is an original tribute to wordless assembly manuals. It does not use IKEA branding, product names, typography, or copied illustrations.
