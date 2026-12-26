export const RING_COLORS = ['red', 'blue', 'yellow'] as const
export type RingColor = (typeof RING_COLORS)[number]
