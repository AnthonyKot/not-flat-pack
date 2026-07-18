# Before It Works — Project North Star

## Purpose

This workspace is an artistic exploration of the hidden complexity inside familiar, meaningful objects.

The central question is:

> How many small things, tools, dependencies, and human actions are required before one apparently simple object can work?

Bicycles, cabins, laptops, cars, and homes are possible subjects, not the product itself. Each deployed site is an experiment and may be rearranged, replaced, or discarded as the idea becomes clearer.

The working title is **Before It Works**.

## Core Experience

The primary interaction has three states:

1. **Whole** — one familiar, deceptively simple finished object.
2. **Exploded** — the object separates into every system, component, material, and fastener on a huge pannable canvas.
3. **Assemble** — the scattered pieces return in dependency order through a deliberately long and intimidating instruction sequence.

The emotional progression should be:

> recognition → curiosity → delightful overwhelm → respect for how things are made

The project should make complexity visible without becoming a conventional shopping list, dashboard, or tutorial site.

## Canvas and Interaction Direction

- Use a large pan-and-zoom SVG canvas as the main stage.
- Treat SVG primarily as a coordinate system and interaction layer, not as a requirement that all artwork be generated from simple geometric primitives.
- Support a continuous disassembly control from finished object to complete component spread.
- Allow progressive zoom from object → subsystem → assembly → individual component or fastener.
- Keep labels quiet until hover, focus, selection, or sufficient zoom.
- Let visitors switch between `Parts`, `Actions`, `Tools`, `Dependencies`, and `Available as a kit` views.
- Show counters growing as more detail becomes visible: systems, components, fasteners, operations, tools, suppliers, and person-hours.
- Selecting a component should reveal what it connects to, what actions consume it, what precedes it, and whether it can be purchased as an assembly.
- Assembly mode should show a truthful step count such as “Step 1 of 637,” not an artificially simplified sequence.
- Provide an accessible semantic inventory outside the visual canvas so the experience is navigable without precision pointing or vision.

## Information Model

Every subject should be represented as structured data rather than hard-coded illustration order.

The minimum concepts are:

- **Object** — the finished meaningful thing.
- **Subsystem** — a functional or structural region of the object.
- **Component** — an individually identifiable piece or purchasable assembly.
- **Material / fastener** — small repeated elements that are easy to overlook but important to the true count.
- **Action** — one assembly, preparation, adjustment, inspection, or finishing operation.
- **Tool** — equipment required by one or more actions.
- **Dependency** — the relationship that establishes valid assembly order.
- **Source / availability** — whether something is sold individually, bundled in a kit, locally fabricated, or owner-supplied.
- **Visual state** — the position and visibility of each piece in whole, exploded, focused, and assembly modes.

Assembly instructions must be derived from the dependency graph. A language model may write captions, humor, and transitions, but it must not invent the actual build order independently of the structured data.

### Decomposition boundaries

- Never claim an object is "completely disassembled" without naming the level at which decomposition stops.
- The current bicycle inventory is **63 handled items across 38 component types in a frame-up build**. It includes prebuilt wheels and other subassemblies; it is not every constituent piece of a bicycle.
- Classify inventory entries as `part`, `subassembly`, or `consumable`. Counts and interface labels must preserve that distinction.
- Treat subassemblies as possible entrances to deeper levels. A prebuilt wheel may later open into its rim, hub, spokes, nipples, bearings, axle, seals, and fasteners.
- The project should reveal where a chosen inventory boundary lies rather than conceal it behind an impressive number.

### Action semantics

Use component instances rather than only component types. Repeated items such as spacers, ferrules, and cable clips must receive stable instance identifiers and independent visual placements.

An action should distinguish pieces entering the assembly from pieces merely affected by later work:

~~~ts
interface Action {
  id: string
  verb: ActionVerb
  installs: string[] // instances entering the assembly
  targets: string[]  // instances affected, adjusted, or inspected
  tools: string[]
  requires: string[] // action dependency edges
}
~~~

- Validate that each physical instance is installed exactly once, while allowing subsequent actions to target it repeatedly.
- Allow non-installing actions such as greasing, aligning, tightening, inflating, and checking.
- A future lifecycle may make state explicit: `loose -> positioned -> secured -> adjusted -> verified`.
- Derive a deterministic sequence from dependencies. Authored phase and tie-break order may shape the narrative among equally valid actions, but must not override mechanical constraints.
- Never manufacture actions to reach an impressive target. The correct reference build determines whether the truthful result is 74, 100, or 137 actions.
- All interface counts must come from validated data rather than hard-coded display values.

## Illustration Pipeline

Do not ask an image model to generate one enormous complete exploded diagram. That approach is likely to hallucinate pieces, duplicate parts, lose scale, and drift stylistically.

Use this pipeline instead:

1. Establish one camera angle, projection, line language, palette, lighting rule, and detail level.
2. Build and approve a small representative component family.
3. Generate, draw, model, or trace components in controlled sheets using the fixed visual grammar.
4. Keep every component as a separately positionable asset with a stable identifier.
5. Compose those assets programmatically on the master canvas.
6. Add SVG-native numbers, arrows, callouts, dependency paths, selection states, and motion above the artwork.
7. Review the full inventory for missing, duplicated, or visually inconsistent pieces before producing assembly mode.

Detailed vector groups are welcome. Transparent raster illustrations embedded in SVG are also acceptable. Simple procedural SVG geometry can be used for prototypes, diagrams, and interaction testing, but should not be mistaken for finished component artwork.

The finished-object illustration is a first-class asset, not a fallback. It may cross-fade as separately positionable components emerge from their attachment anchors. This protects the immediate recognizability and beauty of the whole state without requiring every hidden fastener to produce the finished silhouette.

Before scaling the artwork inventory, draw five representative parts with real care across large, medium, and tiny scales. The user must judge this deployed quality sample before the remaining component artwork is commissioned or produced.

## Artistic and Product Principles

- The project is an artistic exercise first. It may be mechanically plausible without claiming to be authoritative construction or repair guidance.
- Complexity is the subject; do not hide it to make the interface conventionally simple.
- Progressive disclosure should make complexity approachable without reducing the true inventory.
- The finished object should initially feel calm and obvious. The exploded state should feel huge, specific, and slightly frightening.
- Humor should come from truthful scale, overlooked details, and human optimism—not from making safety-critical instructions ambiguous.
- A supplier kit comparison is valuable because it exposes where a vendor’s definition of “complete” begins and ends.
- Deployed experiments are checkpoints for learning, not permanent product commitments.
- Prefer one visually convincing subsystem prototype over hundreds of weak generic component drawings.

## Lessons From Existing Experiments

### Bicycle manual

- The component enumeration and dependency-ordered content were strong.
- The existing inventory expands to 63 handled instances across 38 types, with test coverage for the count and layout inventory.
- `src/illustrations/ExplodedCanvas.tsx` is a proven donor for zoom-to-pointer, pointer-capture panning, resize fitting, camera bounds, and visible zoom controls. Port it into a new experiment rather than redesigning the camera first.
- `src/illustrations/explodeLayout.ts` provides useful seed positions and attachment anchors, but its type-level placement must be expanded to per-instance placement.
- The dashboard-like assembly page weakened the feeling of a physical manual.
- Generic programmatic SVG scenes looked like schematic icons rather than authored technical illustrations.
- Preserve the structured inventory and validation ideas; replace the illustration strategy.

### Cabin Anatomy

- The nine-system decomposition successfully communicates that a kit is only a boundary around part of a larger project.
- The CSS exploded stack is a useful conceptual visualization.
- The card inventory is evidence and research, but it is not the ultimate giant-canvas experience.
- The included / partial / owner-supplied comparison should become a reusable view in the larger product.

## Next Prototype Standard

Before attempting a complete laptop, car, or house:

1. Select one recognizable object with a meaningful but manageable subsystem.
2. Inventory that subsystem down to individual components, fasteners, tools, and actions.
3. Produce a coherent artwork family for those components.
4. Place them on a pannable SVG canvas with whole and exploded states.
5. Implement selection and dependency highlighting.
6. Generate assembly mode from the dependency graph.
7. Validate the result at desktop and mobile sizes and deploy it for visual review.

Only expand to the full object after this slice makes the hidden complexity feel compelling.

## Current Bicycle Core-Loop Milestones

Build the next experiment as a separate `before-it-works/` project with its own repository and GitHub Pages deployment. Each milestone ends with a deployed, browser-verifiable checkpoint.

### M1 — Deployed artistic proof

- Show a deliberate finished-bicycle hero illustration.
- Transition from whole to exploded on a large pannable and zoomable canvas.
- Draw five excellent representative parts and use honest numbered placeholders for unfinished artwork.
- Complete one subsystem with roughly 12–20 real actions derived from dependencies.
- Include derived counters and enough of the sequence view to judge the full `whole -> exploded -> assemble` loop.

This is the primary go/no-go gate. Do not author the entire action graph or all component art until the transformation feels compelling on the deployed site.

### M2 — Truthful model

- Declare the exact reference build and decomposition boundary.
- Expand component types into stable instances.
- Add `part`, `subassembly`, and `consumable` classification.
- Implement `installs`, `targets`, tools, dependency edges, validation, deterministic sequencing, and derived counts.

### M3 — Full frame-up build

- Expand the model to all 63 currently handled items.
- Author the naturally resulting action sequence without targeting an arbitrary action count.
- Complete exploded and attachment-anchor placements for every instance.
- Keep safety-critical specifications tied to the selected reference components; present the experience as artistic and mechanically plausible rather than universal repair guidance.

### M4 — Illustration rollout

- Replace placeholders in reviewed batches using the approved visual grammar.
- Preserve true relative scale where it strengthens the experience, while using zoom-aware labels or focus treatments for very small items.
- Review the complete inventory for missing, duplicated, or visually inconsistent pieces.

### M5 — Interaction polish and deeper complexity

- Add long-scroll assembly presentation, scrubbing, touch gestures, inspector views, and dependency highlighting.
- Allow selected subassemblies, beginning with a wheel if useful, to open into deeper inventories and action graphs.
- Keep the standalone semantic inventory and keyboard-accessible navigation equivalent to the canvas experience.

## Quality Bar

An experiment is successful when a visitor can:

- Recognize the finished object immediately.
- Understand how the major systems relate spatially.
- Keep zooming and continue discovering real detail.
- See why assembly order matters.
- Distinguish a raw component from a purchasable subassembly or kit.
- Feel surprised by the number of pieces and actions without becoming lost in interface chrome.
- Leave with more respect for the accumulated design and labor behind the object.
