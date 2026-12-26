const POP_GAIN = 0.32
const MISTAKE_GAIN = 0.19

interface ToneOptions {
  frequency: number
  duration: number
  gain: number
  type: OscillatorType
}

// Plays one short tone. Only call this from a user action, because browsers block sound before one.
function playTone({ frequency, duration, gain, type }: ToneOptions): boolean {
  if (typeof window.AudioContext !== 'function') return false
  const context = new window.AudioContext()
  const oscillator = context.createOscillator()
  const volume = context.createGain()
  oscillator.type = type
  oscillator.frequency.value = frequency
  volume.gain.value = gain
  oscillator.connect(volume)
  volume.connect(context.destination)
  oscillator.onended = () => {
    void context.close()
  }
  oscillator.start()
  oscillator.stop(context.currentTime + duration)
  return true
}

export function playPopSound(): boolean {
  return playTone({ frequency: 660, duration: 0.12, gain: POP_GAIN, type: 'triangle' })
}

// A low, soft tone for a wrong balloon. It is meant to guide, not to punish.
export function playMistakeSound(): boolean {
  return playTone({ frequency: 220, duration: 0.2, gain: MISTAKE_GAIN, type: 'sine' })
}
