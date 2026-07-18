export type PartCategory =
  | 'frameset'
  | 'cockpit'
  | 'drivetrain'
  | 'wheels'
  | 'brakes'
  | 'finishing'

export type PartIconName =
  | 'frame'
  | 'fork'
  | 'ring'
  | 'spacer'
  | 'cap'
  | 'stem'
  | 'bar'
  | 'grip'
  | 'clamp'
  | 'post'
  | 'saddle'
  | 'bottom-bracket'
  | 'crank'
  | 'bolt'
  | 'wheel'
  | 'tape'
  | 'tube'
  | 'tire'
  | 'cog'
  | 'skewer'
  | 'nut'
  | 'brake'
  | 'lever'
  | 'cable'
  | 'housing'
  | 'ferrule'
  | 'pedal'
  | 'chain'
  | 'link'
  | 'reflector'
  | 'clip'
  | 'valve'

export interface ManualPart {
  id: string
  number: string
  name: string
  shortName: string
  quantity: number
  category: PartCategory
  icon: PartIconName
  note?: string
}

export interface ManualTool {
  id: string
  name: string
  icon: string
  note: string
}

export type StepPhase = 'prepare' | 'structure' | 'motion' | 'control' | 'finish'

export interface ManualStep {
  id: string
  number: number
  phase: StepPhase
  eyebrow: string
  title: string
  caption: string
  parts: string[]
  tools: string[]
  diagram: string
  alt: string
  safety?: string
  tip?: string
  completion: string
}

export interface Manual {
  slug: string
  issue: string
  kicker: string
  title: string
  subtitle: string
  description: string
  accent: string
  parts: ManualPart[]
  tools: ManualTool[]
  steps: ManualStep[]
}

export const categoryLabels: Record<PartCategory, string> = {
  frameset: 'The bones',
  cockpit: 'Where decisions happen',
  drivetrain: 'Forward, eventually',
  wheels: 'Round things',
  brakes: 'Very important things',
  finishing: 'Small but mighty',
}

export const phaseLabels: Record<StepPhase, string> = {
  prepare: 'Before confidence',
  structure: 'Give it a shape',
  motion: 'Make it move',
  control: 'Make it stop',
  finish: 'Check everything twice',
}
