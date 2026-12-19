const PREVIEW_FREQUENCY_HZ = 440
const PREVIEW_DURATION_S = 0.4
const PREVIEW_MAX_GAIN = 0.4

// Plays a short tone so players can check their volume. Only call this from a user action.
export function playPreviewTone(volume: number): boolean {
  if (typeof window.AudioContext !== 'function') return false
  const context = new window.AudioContext()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.frequency.value = PREVIEW_FREQUENCY_HZ
  gain.gain.value = (volume / 100) * PREVIEW_MAX_GAIN
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.onended = () => {
    void context.close()
  }
  oscillator.start()
  oscillator.stop(context.currentTime + PREVIEW_DURATION_S)
  return true
}
