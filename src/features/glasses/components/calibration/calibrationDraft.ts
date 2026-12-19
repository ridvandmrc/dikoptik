import type { EyeSettings, EyeSide, FilterPair, GlassesSettings } from '../../../../types/glasses'

// What the player says they see when they look at the two test shapes with the left eye.
export type LensAnswer = 'unanswered' | 'red' | 'other' | 'both'

// The wizard edits a draft. Nothing is saved until the last step, so cancelling changes nothing.
export interface CalibrationDraft {
  filterPair: FilterPair
  redLens: EyeSide
  lensAnswer: LensAnswer
  eyes: Record<EyeSide, EyeSettings>
}

export interface StepProps {
  draft: CalibrationDraft
  onChange: (patch: Partial<CalibrationDraft>) => void
}

export function createDraft(settings: GlassesSettings): CalibrationDraft {
  const { filterPair, redLens, eyes } = settings
  return { filterPair, redLens, lensAnswer: 'unanswered', eyes }
}

// With the right eye covered, the shape in the left lens' color almost disappears on white.
// So "the red shape disappears" means the red lens is on the left eye, and the other shape means the right eye.
export function getRedLensFromAnswer(answer: LensAnswer, current: EyeSide): EyeSide {
  if (answer === 'red') return 'left'
  if (answer === 'other') return 'right'
  return current
}
