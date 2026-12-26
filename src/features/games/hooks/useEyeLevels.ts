import { useGlassesStore } from '../../../store/glassesStore'
import type { EyeSettings, LensColor } from '../../../types/glasses'
import { getEyeColors, otherEye } from '../../../utils/levels'

interface EyeLevelAttributes {
  'data-brightness': number
  'data-contrast': number
}

interface EyeLevels {
  // Spread onto red things, which the eye behind the red lens sees.
  red: EyeLevelAttributes
  // Spread onto everything else, which the other eye sees.
  other: EyeLevelAttributes
  otherColor: LensColor
}

const toAttributes = (eye: EyeSettings): EyeLevelAttributes => ({
  'data-brightness': eye.brightness,
  'data-contrast': eye.contrast,
})

export function useEyeLevels(): EyeLevels {
  const filterPair = useGlassesStore((state) => state.filterPair)
  const redLens = useGlassesStore((state) => state.redLens)
  const eyes = useGlassesStore((state) => state.eyes)
  const colors = getEyeColors(filterPair, redLens)

  return {
    red: toAttributes(eyes[redLens]),
    other: toAttributes(eyes[otherEye(redLens)]),
    otherColor: colors[otherEye(redLens)],
  }
}
