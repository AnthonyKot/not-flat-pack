import type { Manual, ManualPart } from '../manuals/types'

/** World space for the exploded bicycle vista (IKEA paper coordinates). */
export const EXPLODE_WORLD = {
  width: 2800,
  height: 1800,
  centerX: 1400,
  centerY: 900,
} as const

export interface ExplodeNode {
  partId: string
  x: number
  y: number
  /** Optional scale multiplier for the part glyph (1 = default). */
  scale: number
  /** Point on the assembled ghost bike this part “belongs” to (leader line). */
  anchorX: number
  anchorY: number
}

/**
 * Hand-authored explosion: category clusters around a centered ghost bicycle.
 * Positions are artistic, not mechanical — density is the point.
 */
export const explodeNodes: ExplodeNode[] = [
  // Frameset — left / upper-left of ghost
  { partId: 'frame', x: 980, y: 780, scale: 1.35, anchorX: 1320, anchorY: 900 },
  { partId: 'fork', x: 1120, y: 520, scale: 1.1, anchorX: 1240, anchorY: 720 },
  { partId: 'headset-bearings', x: 1260, y: 430, scale: 0.95, anchorX: 1285, anchorY: 700 },
  { partId: 'compression-ring', x: 1380, y: 400, scale: 0.9, anchorX: 1290, anchorY: 690 },
  { partId: 'top-cover', x: 1490, y: 410, scale: 0.9, anchorX: 1295, anchorY: 680 },
  { partId: 'spacers', x: 1590, y: 450, scale: 0.95, anchorX: 1300, anchorY: 670 },
  { partId: 'top-cap', x: 1680, y: 500, scale: 0.85, anchorX: 1305, anchorY: 660 },

  // Cockpit — top / upper-right
  { partId: 'stem', x: 1780, y: 420, scale: 1.05, anchorX: 1360, anchorY: 650 },
  { partId: 'handlebar', x: 1920, y: 380, scale: 1.15, anchorX: 1400, anchorY: 640 },
  { partId: 'grips', x: 2080, y: 430, scale: 1, anchorX: 1480, anchorY: 640 },
  { partId: 'seat-clamp', x: 1720, y: 620, scale: 0.9, anchorX: 1480, anchorY: 760 },
  { partId: 'seatpost', x: 1840, y: 580, scale: 1.05, anchorX: 1485, anchorY: 720 },
  { partId: 'saddle', x: 1980, y: 540, scale: 1.1, anchorX: 1490, anchorY: 640 },

  // Drivetrain — lower center / lower right
  { partId: 'bottom-bracket', x: 1380, y: 1180, scale: 1.05, anchorX: 1400, anchorY: 980 },
  { partId: 'crankset', x: 1560, y: 1220, scale: 1.15, anchorX: 1400, anchorY: 980 },
  { partId: 'crank-bolts', x: 1700, y: 1280, scale: 0.85, anchorX: 1420, anchorY: 990 },
  { partId: 'freewheel', x: 1880, y: 1180, scale: 1.1, anchorX: 1680, anchorY: 980 },
  { partId: 'left-pedal', x: 1220, y: 1280, scale: 1, anchorX: 1320, anchorY: 1020 },
  { partId: 'right-pedal', x: 1740, y: 1380, scale: 1, anchorX: 1480, anchorY: 1020 },
  { partId: 'chain', x: 1540, y: 1420, scale: 1.05, anchorX: 1540, anchorY: 1000 },
  { partId: 'quick-link', x: 1400, y: 1480, scale: 0.85, anchorX: 1500, anchorY: 1000 },

  // Wheels — far left and far right (the big circles of doom)
  { partId: 'front-wheel', x: 520, y: 900, scale: 1.45, anchorX: 1120, anchorY: 980 },
  { partId: 'rear-wheel', x: 2280, y: 900, scale: 1.45, anchorX: 1680, anchorY: 980 },
  { partId: 'rim-tape', x: 420, y: 620, scale: 0.95, anchorX: 1120, anchorY: 960 },
  { partId: 'inner-tubes', x: 380, y: 780, scale: 0.95, anchorX: 1120, anchorY: 970 },
  { partId: 'tires', x: 400, y: 1100, scale: 1.05, anchorX: 1120, anchorY: 990 },
  { partId: 'front-skewer', x: 620, y: 1180, scale: 0.95, anchorX: 1120, anchorY: 980 },
  { partId: 'rear-axle-nuts', x: 2180, y: 1180, scale: 0.9, anchorX: 1680, anchorY: 980 },

  // Brakes — upper mid / scattered small hardware
  { partId: 'front-brake', x: 760, y: 520, scale: 1.05, anchorX: 1180, anchorY: 780 },
  { partId: 'rear-brake', x: 920, y: 420, scale: 1.05, anchorX: 1580, anchorY: 820 },
  { partId: 'brake-levers', x: 2140, y: 620, scale: 1, anchorX: 1450, anchorY: 640 },
  { partId: 'brake-cables', x: 720, y: 680, scale: 0.95, anchorX: 1350, anchorY: 760 },
  { partId: 'cable-housing', x: 640, y: 400, scale: 0.95, anchorX: 1320, anchorY: 740 },
  { partId: 'ferrules', x: 560, y: 500, scale: 0.8, anchorX: 1300, anchorY: 750 },
  { partId: 'cable-ends', x: 840, y: 360, scale: 0.8, anchorX: 1380, anchorY: 760 },

  // Finishing — bottom scatter
  { partId: 'reflectors', x: 1080, y: 1420, scale: 0.95, anchorX: 1400, anchorY: 860 },
  { partId: 'cable-clips', x: 960, y: 1320, scale: 0.85, anchorX: 1360, anchorY: 880 },
  { partId: 'valve-caps', x: 2020, y: 1320, scale: 0.8, anchorX: 1120, anchorY: 980 },
]

export function totalPieces(parts: ManualPart[]): number {
  return parts.reduce((sum, part) => sum + part.quantity, 0)
}

export function partById(manual: Manual, id: string): ManualPart | undefined {
  return manual.parts.find((part) => part.id === id)
}

export function stepsUsingPart(manual: Manual, partId: string): number[] {
  return manual.steps.filter((step) => step.parts.includes(partId)).map((step) => step.number)
}

/** Earliest assembly step that consumes this part (1-based). Infinity if unused. */
export function firstStepForPart(manual: Manual, partId: string): number {
  const numbers = stepsUsingPart(manual, partId)
  return numbers.length ? Math.min(...numbers) : Number.POSITIVE_INFINITY
}

export interface PieceInstance {
  key: string
  partId: string
  unitIndex: number
  /** True for the primary numbered card; false for satellite duplicates. */
  primary: boolean
  x: number
  y: number
  scale: number
  anchorX: number
  anchorY: number
}

/**
 * Expand type-nodes into every loose piece on the floor.
 * Quantity > 1 fans out in a tight arc so density reads as physical count.
 */
export function expandToPieces(manual: Manual): PieceInstance[] {
  const byId = new Map(manual.parts.map((part) => [part.id, part]))
  const pieces: PieceInstance[] = []

  for (const node of explodeNodes) {
    const part = byId.get(node.partId)
    const quantity = part?.quantity ?? 1
    for (let unit = 0; unit < quantity; unit += 1) {
      const primary = unit === 0
      const offset = primary ? { x: 0, y: 0 } : satelliteOffset(unit, quantity, node.scale)
      pieces.push({
        key: `${node.partId}::${unit}`,
        partId: node.partId,
        unitIndex: unit,
        primary,
        x: node.x + offset.x,
        y: node.y + offset.y,
        scale: primary ? node.scale : Math.max(0.55, node.scale * 0.62),
        anchorX: node.anchorX,
        anchorY: node.anchorY,
      })
    }
  }

  return pieces
}

function satelliteOffset(unit: number, quantity: number, scale: number) {
  // unit 0 is primary; satellites start at 1
  const index = unit - 1
  const count = Math.max(1, quantity - 1)
  const radius = 54 + scale * 28 + (count > 3 ? 12 : 0)
  const start = -Math.PI * 0.55
  const sweep = Math.PI * 1.05
  const angle = start + (sweep * index) / Math.max(1, count - 1 || 1)
  // Single satellite sits to the lower-right
  if (count === 1) return { x: radius * 0.85, y: radius * 0.55 }
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius }
}

/** How many loose pieces are still on the floor after completing `completedSteps` (0 = all loose). */
export function piecesStillLoose(manual: Manual, completedSteps: number): number {
  return manual.parts.reduce((sum, part) => {
    const first = firstStepForPart(manual, part.id)
    return sum + (first <= completedSteps ? 0 : part.quantity)
  }, 0)
}

/** Initial camera: fit the whole world with a little margin. */
export function fitCamera(viewportWidth: number, viewportHeight: number) {
  const margin = 48
  const scale = Math.min(
    (viewportWidth - margin * 2) / EXPLODE_WORLD.width,
    (viewportHeight - margin * 2) / EXPLODE_WORLD.height,
  )
  const k = Math.max(0.12, Math.min(scale, 1.2))
  return {
    k,
    x: (viewportWidth - EXPLODE_WORLD.width * k) / 2,
    y: (viewportHeight - EXPLODE_WORLD.height * k) / 2,
  }
}
