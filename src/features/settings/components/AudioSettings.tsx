import { Volume2 } from 'lucide-react'
import { Button } from '../../../components/common/Button'
import { CheckboxField } from '../../../components/common/CheckboxField'
import { Icon } from '../../../components/common/Icon'
import { RangeField } from '../../../components/common/RangeField'
import { useTranslation } from '../../../hooks/useTranslation'
import { playPreviewTone } from '../../../services/audio'
import { useAnnouncerStore } from '../../../store/announcerStore'
import { useSettingsStore } from '../../../store/settingsStore'
import { SettingsSection } from './SettingsSection'

const VOLUME_STEP = 5

export function AudioSettings() {
  const { t, formatNumber } = useTranslation()
  const masterVolume = useSettingsStore((state) => state.masterVolume)
  const soundEffects = useSettingsStore((state) => state.soundEffects)
  const update = useSettingsStore((state) => state.update)
  const announce = useAnnouncerStore((state) => state.announce)

  // Sound only ever plays from this button, never automatically.
  const handleTestSound = () => {
    if (!soundEffects) {
      announce(t('settings.audio.testSound.off'))
      return
    }
    if (!playPreviewTone(masterVolume)) announce(t('settings.audio.testSound.unsupported'))
  }

  return (
    <SettingsSection title={t('settings.audio.title')} description={t('settings.audio.description')}>
      <RangeField
        label={t('settings.audio.volume')}
        min={0}
        max={100}
        step={VOLUME_STEP}
        value={masterVolume}
        valueText={t('settings.audio.volumeValue', { value: formatNumber(masterVolume) })}
        onChange={(value) => update({ masterVolume: value })}
      />
      <CheckboxField
        label={t('settings.audio.soundEffects')}
        description={t('settings.audio.soundEffectsHint')}
        checked={soundEffects}
        onChange={(event) => update({ soundEffects: event.target.checked })}
      />
      <div>
        <Button variant="secondary" onClick={handleTestSound}>
          <Icon icon={Volume2} size="sm" />
          {t('settings.audio.testSound')}
        </Button>
      </div>
    </SettingsSection>
  )
}
