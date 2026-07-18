import type { Manual } from './types'

export function validateManual(manual: Manual, diagramIds: readonly string[]): string[] {
  const errors: string[] = []
  const partIds = new Set<string>()
  const partNumbers = new Set<string>()
  const toolIds = new Set<string>()
  const stepIds = new Set<string>()
  const validDiagrams = new Set(diagramIds)

  for (const part of manual.parts) {
    if (partIds.has(part.id)) errors.push(`Duplicate part id: ${part.id}`)
    if (partNumbers.has(part.number)) errors.push(`Duplicate part number: ${part.number}`)
    if (part.quantity < 1) errors.push(`Part ${part.id} has an invalid quantity`)
    partIds.add(part.id)
    partNumbers.add(part.number)
  }

  for (const tool of manual.tools) {
    if (toolIds.has(tool.id)) errors.push(`Duplicate tool id: ${tool.id}`)
    toolIds.add(tool.id)
  }

  for (const [index, step] of manual.steps.entries()) {
    if (stepIds.has(step.id)) errors.push(`Duplicate step id: ${step.id}`)
    if (step.number !== index + 1) errors.push(`Step ${step.id} is out of sequence`)
    if (!validDiagrams.has(step.diagram)) errors.push(`Step ${step.id} uses unknown diagram: ${step.diagram}`)
    for (const partId of step.parts) {
      if (!partIds.has(partId)) errors.push(`Step ${step.id} references unknown part: ${partId}`)
    }
    for (const toolId of step.tools) {
      if (!toolIds.has(toolId)) errors.push(`Step ${step.id} references unknown tool: ${toolId}`)
    }
    stepIds.add(step.id)
  }

  return errors
}
