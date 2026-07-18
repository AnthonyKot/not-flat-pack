import { describe, expect, it } from 'vitest'
import { bicycleManual } from '../manuals/bicycle'
import { expandToPieces, explodeNodes, piecesStillLoose, totalPieces } from './explodeLayout'

describe('explode layout', () => {
  it('places every inventoried part exactly once', () => {
    const laidOut = explodeNodes.map((node) => node.partId).sort()
    const inventory = bicycleManual.parts.map((part) => part.id).sort()
    expect(laidOut).toEqual(inventory)
  })

  it('counts loose pieces from quantities', () => {
    expect(totalPieces(bicycleManual.parts)).toBe(63)
  })

  it('expands nodes into one instance per loose piece', () => {
    const pieces = expandToPieces(bicycleManual)
    expect(pieces).toHaveLength(63)
    expect(pieces.filter((piece) => piece.primary)).toHaveLength(bicycleManual.parts.length)
  })

  it('empties the floor after every assembly step', () => {
    expect(piecesStillLoose(bicycleManual, 0)).toBe(63)
    expect(piecesStillLoose(bicycleManual, bicycleManual.steps.length)).toBe(0)
  })
})
