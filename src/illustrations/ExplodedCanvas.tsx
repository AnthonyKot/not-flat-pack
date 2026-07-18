import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { categoryLabels, type Manual, type ManualPart } from '../manuals/types'
import { PartIcon } from './PartIcon'
import {
  EXPLODE_WORLD,
  expandToPieces,
  firstStepForPart,
  fitCamera,
  partById,
  piecesStillLoose,
  stepsUsingPart,
  totalPieces,
  type PieceInstance,
} from './explodeLayout'

interface Camera {
  x: number
  y: number
  k: number
}

interface ExplodedCanvasProps {
  manual: Manual
}

const MIN_K = 0.12
const MAX_K = 2.8

export function ExplodedCanvas({ manual }: ExplodedCanvasProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [camera, setCamera] = useState<Camera>({ x: 40, y: 40, k: 0.35 })
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  /** 0 = fully exploded; N = pretend the first N assembly steps are done. */
  const [assembledThrough, setAssembledThrough] = useState(0)
  const [showEveryPiece, setShowEveryPiece] = useState(true)
  const dragRef = useRef<{ pointerId: number; lastX: number; lastY: number; moved: boolean } | null>(null)

  const pieceCount = useMemo(() => totalPieces(manual.parts), [manual.parts])
  const pieces = useMemo(() => expandToPieces(manual), [manual])
  const selected = selectedId ? partById(manual, selectedId) : undefined
  const selectedSteps = selectedId ? stepsUsingPart(manual, selectedId) : []
  const looseNow = piecesStillLoose(manual, assembledThrough)
  const installedNow = pieceCount - looseNow
  const ghostFill = assembledThrough / Math.max(1, manual.steps.length)

  const visiblePieces = useMemo(() => {
    return pieces.filter((piece) => {
      if (!showEveryPiece && !piece.primary) return false
      const first = firstStepForPart(manual, piece.partId)
      // Once a part's first step is "done", the piece flies home — hide satellites, fade primary toward anchor.
      if (first <= assembledThrough && !piece.primary) return false
      return true
    })
  }, [pieces, showEveryPiece, assembledThrough, manual])

  const orderedPartIds = useMemo(() => pieces.filter((p) => p.primary).map((p) => p.partId), [pieces])

  const refit = useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const { width, height } = el.getBoundingClientRect()
    setCamera(fitCamera(width, height))
  }, [])

  const zoomAt = useCallback((clientX: number, clientY: number, factor: number) => {
    const el = viewportRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = clientX - rect.left
    const py = clientY - rect.top
    setCamera((prev) => {
      const nextK = clamp(prev.k * factor, MIN_K, MAX_K)
      if (nextK === prev.k) return prev
      const worldX = (px - prev.x) / prev.k
      const worldY = (py - prev.y) / prev.k
      return {
        k: nextK,
        x: px - worldX * nextK,
        y: py - worldY * nextK,
      }
    })
  }, [])

  useEffect(() => {
    refit()
    const el = viewportRef.current
    if (!el) return
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => refit()) : null
    observer?.observe(el)
    const onWheelNative = (event: WheelEvent) => {
      event.preventDefault()
      const factor = Math.exp(-event.deltaY * 0.0015)
      zoomAt(event.clientX, event.clientY, factor)
    }
    el.addEventListener('wheel', onWheelNative, { passive: false })
    return () => {
      observer?.disconnect()
      el.removeEventListener('wheel', onWheelNative)
    }
  }, [refit, zoomAt])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null)
        return
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, select')) return
      event.preventDefault()
      const current = selectedId ? orderedPartIds.indexOf(selectedId) : -1
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const next = orderedPartIds[(current + delta + orderedPartIds.length) % orderedPartIds.length]
      setSelectedId(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedId, orderedPartIds])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    const target = event.target as HTMLElement
    if (target.closest('[data-part-node]')) return
    dragRef.current = { pointerId: event.pointerId, lastX: event.clientX, lastY: event.clientY, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.lastX
    const dy = event.clientY - drag.lastY
    if (Math.abs(dx) + Math.abs(dy) > 2) drag.moved = true
    drag.lastX = event.clientX
    drag.lastY = event.clientY
    setCamera((prev) => ({ ...prev, x: prev.x + dx, y: prev.y + dy }))
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (drag?.pointerId === event.pointerId) {
      if (!drag.moved) setSelectedId(null)
      dragRef.current = null
    }
  }

  const activeId = hoveredId ?? selectedId
  const stepLabel =
    assembledThrough === 0
      ? 'Floor only'
      : assembledThrough >= manual.steps.length
        ? 'Complete'
        : `After step ${String(assembledThrough).padStart(2, '0')}`

  return (
    <div className="explode-root">
      <header className="explode-chrome">
        <div className="explode-brand">
          <span className="explode-kicker">{manual.kicker}</span>
          <h1>{manual.title}</h1>
          <p>Completely disassembled · schematic inventory · not to scale</p>
        </div>

        <dl className="explode-counts" aria-label="Thesis counts">
          <div>
            <dt>Component types</dt>
            <dd>{String(manual.parts.length).padStart(2, '0')}</dd>
          </div>
          <div className={assembledThrough > 0 ? 'is-live' : undefined}>
            <dt>Still on the floor</dt>
            <dd>{String(looseNow).padStart(2, '0')}</dd>
          </div>
          <div>
            <dt>Assembly actions</dt>
            <dd>{String(manual.steps.length).padStart(2, '0')}</dd>
          </div>
        </dl>

        <div className="explode-tools">
          <button
            type="button"
            className={`explode-tool ${showEveryPiece ? 'is-on' : ''}`}
            onClick={() => setShowEveryPiece((v) => !v)}
            aria-pressed={showEveryPiece}
            title="Show every loose piece, not just component types"
          >
            {showEveryPiece ? `${pieceCount} pcs` : `${manual.parts.length} types`}
          </button>
          <button type="button" className="explode-tool" onClick={() => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.2)} aria-label="Zoom in">
            +
          </button>
          <button type="button" className="explode-tool" onClick={() => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1 / 1.2)} aria-label="Zoom out">
            −
          </button>
          <button type="button" className="explode-tool" onClick={refit}>
            Fit
          </button>
        </div>
      </header>

      <div className="explode-scrubber" role="group" aria-label="Reassembly progress">
        <div className="explode-scrubber-copy">
          <span className="explode-scrubber-kicker">Pretend you assemble</span>
          <strong>{stepLabel}</strong>
          <span className="explode-scrubber-meta">
            {installedNow} installed · {looseNow} loose
          </span>
        </div>
        <input
          className="explode-range"
          type="range"
          min={0}
          max={manual.steps.length}
          step={1}
          value={assembledThrough}
          onChange={(event) => setAssembledThrough(Number(event.target.value))}
          aria-label="Reassembly progress"
          aria-valuetext={stepLabel}
        />
        <div className="explode-scrubber-ends" aria-hidden="true">
          <span>0</span>
          <span>{manual.steps.length}</span>
        </div>
        <div className="explode-scrubber-actions">
          <button type="button" className="explode-tool" onClick={() => setAssembledThrough(0)} disabled={assembledThrough === 0}>
            Explode
          </button>
          <button
            type="button"
            className="explode-tool"
            onClick={() => setAssembledThrough((n) => Math.min(manual.steps.length, n + 1))}
            disabled={assembledThrough >= manual.steps.length}
          >
            +1 step
          </button>
        </div>
      </div>

      <p className="explode-hint">Drag the paper · scroll to zoom · click a part · ← → cycle · Esc clears</p>

      <div
        ref={viewportRef}
        className="explode-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="application"
        aria-label="Exploded bicycle parts canvas"
      >
        <div
          className="explode-world"
          style={{
            width: EXPLODE_WORLD.width,
            height: EXPLODE_WORLD.height,
            transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.k})`,
          }}
        >
          <svg
            className="explode-svg"
            viewBox={`0 0 ${EXPLODE_WORLD.width} ${EXPLODE_WORLD.height}`}
            width={EXPLODE_WORLD.width}
            height={EXPLODE_WORLD.height}
            role="img"
            aria-label="Exploded schematic of Bicycle No. 1"
          >
            <defs>
              <pattern id="explode-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M80 0H0V80" fill="none" stroke="rgba(23,33,38,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#explode-grid)" />

            <g
              className="explode-ghost"
              style={{ opacity: 0.12 + ghostFill * 0.72 }}
              transform={`translate(${EXPLODE_WORLD.centerX - 460} ${EXPLODE_WORLD.centerY - 260}) scale(1.02)`}
            >
              <GhostBicycle solid={ghostFill > 0.85} />
              <text x="460" y="520" textAnchor="middle" className="explode-ghost-label">
                {assembledThrough === 0 ? 'MEMORY OF A BICYCLE' : assembledThrough >= manual.steps.length ? 'A BICYCLE AGAIN' : 'BECOMING A BICYCLE'}
              </text>
            </g>

            <g className="explode-leaders" aria-hidden="true">
              {visiblePieces
                .filter((piece) => piece.primary)
                .map((piece) => {
                  const installed = firstStepForPart(manual, piece.partId) <= assembledThrough
                  const isActive = activeId === piece.partId
                  if (installed && !isActive) return null
                  return (
                    <line
                      key={`lead-${piece.key}`}
                      x1={installed ? piece.anchorX : piece.x}
                      y1={installed ? piece.anchorY : piece.y}
                      x2={piece.anchorX}
                      y2={piece.anchorY}
                      className={isActive ? 'is-active' : undefined}
                    />
                  )
                })}
            </g>

            <g className="explode-cluster-labels" aria-hidden="true" style={{ opacity: assembledThrough > 4 ? 0.25 : 1 }}>
              <text x="1080" y="340">THE BONES</text>
              <text x="1960" y="320">WHERE DECISIONS HAPPEN</text>
              <text x="380" y="860">ROUND THINGS</text>
              <text x="2360" y="860">ROUND THINGS</text>
              <text x="1480" y="1580">FORWARD, EVENTUALLY</text>
              <text x="700" y="300">VERY IMPORTANT THINGS</text>
            </g>
          </svg>

          {visiblePieces.map((piece) => {
            const part = partById(manual, piece.partId)
            if (!part) return null
            const installed = firstStepForPart(manual, piece.partId) <= assembledThrough
            return (
              <PartNode
                key={piece.key}
                piece={piece}
                part={part}
                installed={installed}
                selected={selectedId === part.id}
                hovered={hoveredId === part.id}
                onSelect={() => setSelectedId(part.id)}
                onHover={(on) => setHoveredId(on ? part.id : null)}
              />
            )
          })}
        </div>
      </div>

      <aside className={`explode-inspector ${selected ? 'has-selection' : ''}`} aria-live="polite">
        {selected ? (
          <>
            <div className="explode-inspector-number">{selected.number}</div>
            <div className="explode-inspector-body">
              <p className="explode-inspector-cat">{categoryLabels[selected.category]}</p>
              <h2>{selected.name}</h2>
              <p className="explode-inspector-meta">
                <span>×{selected.quantity}</span>
                <span>{selected.shortName}</span>
                {selected.note && <span>{selected.note}</span>}
                {firstStepForPart(manual, selected.id) <= assembledThrough && <span className="explode-installed-tag">Installed in this scrub</span>}
              </p>
              {selectedSteps.length > 0 && (
                <p className="explode-inspector-steps">
                  Appears in step{selectedSteps.length === 1 ? '' : 's'}{' '}
                  {selectedSteps.map((n) => String(n).padStart(2, '0')).join(' · ')}
                </p>
              )}
            </div>
            <div className="explode-inspector-actions">
              <PartIcon name={selected.icon} className="explode-inspector-icon" />
              <button type="button" className="text-button" onClick={() => setSelectedId(null)}>
                Clear
              </button>
              {selectedSteps[0] != null && (
                <a className="text-button" href={`#step-${String(selectedSteps[0]).padStart(2, '0')}`}>
                  Open first step →
                </a>
              )}
            </div>
          </>
        ) : (
          <p className="explode-inspector-empty">
            <b>{manual.parts.length}</b> kinds · <b>{pieceCount}</b> pieces · <b>{manual.steps.length}</b> actions.
            {showEveryPiece ? ' Every loose piece is drawn.' : ' Showing one card per component type.'} Drag the reassembly slider to watch the floor empty.
          </p>
        )}
      </aside>
    </div>
  )
}

function PartNode({
  piece,
  part,
  installed,
  selected,
  hovered,
  onSelect,
  onHover,
}: {
  piece: PieceInstance
  part: ManualPart
  installed: boolean
  selected: boolean
  hovered: boolean
  onSelect: () => void
  onHover: (on: boolean) => void
}) {
  const size = 128 * piece.scale
  const x = installed ? piece.anchorX : piece.x
  const y = installed ? piece.anchorY : piece.y
  const classes = [
    'explode-node',
    piece.primary ? 'is-primary' : 'is-satellite',
    selected ? 'is-selected' : '',
    hovered ? 'is-hovered' : '',
    installed ? 'is-installed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      data-part-node
      className={classes}
      style={{
        left: x,
        top: y,
        width: size,
        height: piece.primary ? size + 44 : size * 0.85,
        transform: 'translate(-50%, -50%)',
        zIndex: selected ? 5 : piece.primary ? 2 : 1,
      }}
      onClick={(event) => {
        event.stopPropagation()
        onSelect()
      }}
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      aria-pressed={selected}
      aria-label={`${part.number} ${part.shortName}${piece.primary ? '' : ` unit ${piece.unitIndex + 1}`}, quantity ${part.quantity}${installed ? ', installed' : ''}`}
    >
      {piece.primary && (
        <span className="explode-node-ring" aria-hidden="true">
          {part.number}
        </span>
      )}
      <span className="explode-node-glyph" style={{ width: size * (piece.primary ? 0.78 : 0.7), height: size * (piece.primary ? 0.58 : 0.55) }}>
        <PartIcon name={part.icon} />
      </span>
      {piece.primary && (
        <>
          <span className="explode-node-name">{part.shortName}</span>
          <span className="explode-node-qty">×{part.quantity}</span>
        </>
      )}
    </button>
  )
}

function GhostBicycle({ solid = false }: { solid?: boolean }) {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={solid ? 4 : 3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={solid ? undefined : '10 9'}
    >
      <circle cx="246" cy="374" r="102" />
      <circle cx="246" cy="374" r="95" />
      <circle cx="675" cy="374" r="102" />
      <circle cx="675" cy="374" r="95" />
      <path
        className="explode-ghost-heavy"
        d="M246 374 410 190 472 374H246L595 230 675 374M410 190h185M472 374 595 230M595 230l80 144"
        strokeDasharray={solid ? undefined : '14 10'}
      />
      <path d="M403 190h-28M410 190l-11-48M376 140h75" />
      <path d="M595 230 574 174M574 174h48M598 174l30-20" />
      <circle cx="472" cy="374" r="28" />
      <path d="M472 374 537 413h32M472 374 414 420h-31" />
      {solid && (
        <g className="explode-ghost-done">
          <path d="M247 374c58-20 126-15 167 18M472 374c64-13 123-13 203 0" />
        </g>
      )}
    </g>
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
