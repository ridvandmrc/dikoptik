export interface SpeakOptions {
  text: string
  lang: string
  // 0 to 100, matching the master volume setting
  volume: number
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

// Speech only ever starts from an explicit user action, never automatically.
export function speakText({ text, lang, volume }: SpeakOptions): void {
  if (!isSpeechSupported()) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.volume = volume / 100
  window.speechSynthesis.speak(utterance)
}

export function cancelSpeech(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel()
}
