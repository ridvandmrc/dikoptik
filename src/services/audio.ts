const MAX_GAIN = 0.4

interface ToneOptions {
  frequency: number
  duration: number
  volume: number
  type?: OscillatorType
}

// Plays one short tone. Only call this from a user action, because browsers block sound before one.
function playTone({ frequency, duration, volume, type = 'sine' }: ToneOptions): boolean {
  if (typeof window.AudioContext !== 'function') return false
  const context = new window.AudioContext()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = type
  oscillator.frequency.value = frequency
  gain.gain.value = (volume / 100) * MAX_GAIN
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.onended = () => {
    void context.close()
  }
  oscillator.start()
  oscillator.stop(context.currentTime + duration)
  return true
}

// A tone so players can check their volume.
export function playPreviewTone(volume: number): boolean {
  return playTone({ frequency: 440, duration: 0.4, volume })
}

export function playPopSound(volume: number): boolean {
  return playTone({ frequency: 660, duration: 0.12, volume, type: 'triangle' })
}

// A low, soft tone for a wrong balloon. It is meant to guide, not to punish.
export function playMistakeSound(volume: number): boolean {
  return playTone({ frequency: 220, duration: 0.2, volume: volume * 0.6, type: 'sine' })
}
