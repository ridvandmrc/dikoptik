import { Volume2 } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import { cancelSpeech, isSpeechSupported, speakText } from '../../services/speech'
import { useSettingsStore } from '../../store/settingsStore'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'

interface SpeakButtonProps {
  text: string
}

// Optional spoken guidance. It renders only when the user turned it on in settings, and it
// speaks only when pressed, so it never competes with the user's own screen reader.
export function SpeakButton({ text }: SpeakButtonProps) {
  const enabled = useSettingsStore((state) => state.spokenGuidance)
  const volume = useSettingsStore((state) => state.masterVolume)
  const { t, intlLocale } = useTranslation()

  useEffect(() => cancelSpeech, [])

  if (!enabled || !isSpeechSupported()) return null

  return (
    <Button variant="secondary" onClick={() => speakText({ text, lang: intlLocale, volume })}>
      <Icon icon={Volume2} size="sm" />
      {t('a11y.readAloud')}
    </Button>
  )
}
