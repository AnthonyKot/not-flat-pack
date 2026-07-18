import { describe, expect, it } from 'vitest'
import { diagramIds } from '../illustrations/Diagram'
import { bicycleManual } from './bicycle'
import { validateManual } from './validate'

describe('bicycle manual content', () => {
  it('contains a complete, valid fourteen-step manual', () => {
    expect(bicycleManual.parts).toHaveLength(38)
    expect(bicycleManual.tools).toHaveLength(7)
    expect(bicycleManual.steps).toHaveLength(14)
    expect(validateManual(bicycleManual, diagramIds)).toEqual([])
  })

  it('keeps every safety-critical phase explicitly marked', () => {
    const criticalSteps = [2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14]
    for (const number of criticalSteps) {
      expect(bicycleManual.steps[number - 1].safety, `step ${number}`).toBeTruthy()
    }
  })

  it('reports invalid references and diagram registrations', () => {
    const invalid = structuredClone(bicycleManual)
    invalid.steps[0].parts.push('imaginary-washer')
    invalid.steps[0].diagram = 'missing-scene'
    expect(validateManual(invalid, diagramIds)).toEqual([
      'Step step-01 uses unknown diagram: missing-scene',
      'Step step-01 references unknown part: imaginary-washer',
    ])
  })

  it('uses every inventoried component in at least one step', () => {
    const usedParts = new Set(bicycleManual.steps.flatMap((step) => step.parts))
    expect(bicycleManual.parts.filter((part) => !usedParts.has(part.id))).toEqual([])
  })
})
