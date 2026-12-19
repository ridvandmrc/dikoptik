import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../../app/routes/paths'
import { Button } from '../../../../components/common/Button'
import { ButtonLink } from '../../../../components/common/ButtonLink'
import { useTranslation } from '../../../../hooks/useTranslation'
import type { TranslationKey } from '../../../../i18n/translate'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { useGlassesStore } from '../../../../store/glassesStore'
import { createDraft, type CalibrationDraft } from './calibrationDraft'
import { EyeCheckStep } from './EyeCheckStep'
import { GlassesColorsStep } from './GlassesColorsStep'
import { LensSideStep } from './LensSideStep'
import { SummaryStep } from './SummaryStep'
import { WizardStepHeading } from './WizardStepHeading'
import styles from './CalibrationWizard.module.scss'

const STEP_TITLE_KEYS: readonly TranslationKey[] = [
  'glasses.wizard.colors.title',
  'glasses.wizard.lens.title',
  'glasses.eye.left',
  'glasses.eye.right',
  'glasses.wizard.summary.title',
]
const LAST_STEP = STEP_TITLE_KEYS.length - 1

export function CalibrationWizard() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const announce = useAnnouncerStore((state) => state.announce)
  const update = useGlassesStore((state) => state.update)
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<CalibrationDraft>(() => createDraft(useGlassesStore.getState()))

  const handleChange = (patch: Partial<CalibrationDraft>) => setDraft((current) => ({ ...current, ...patch }))

  const handleFinish = () => {
    update({ filterPair: draft.filterPair, redLens: draft.redLens, eyes: draft.eyes, calibrated: true })
    announce(t('glasses.wizard.done'))
    navigate(ROUTES.glassesSettings)
  }

  // The lens check must give a clear answer before the player can continue.
  const canContinue = step !== 1 || draft.lensAnswer === 'red' || draft.lensAnswer === 'other'

  return (
    <section aria-label={t('glasses.wizard.title')} className={styles.wizard}>
      <WizardStepHeading
        key={step}
        title={t(STEP_TITLE_KEYS[step])}
        step={step + 1}
        total={STEP_TITLE_KEYS.length}
        focusOnMount={step > 0}
      />
      {step === 0 && <GlassesColorsStep draft={draft} onChange={handleChange} />}
      {step === 1 && <LensSideStep draft={draft} onChange={handleChange} />}
      {step === 2 && <EyeCheckStep side="left" draft={draft} onChange={handleChange} />}
      {step === 3 && <EyeCheckStep side="right" draft={draft} onChange={handleChange} />}
      {step === LAST_STEP && <SummaryStep draft={draft} />}
      <div className={styles.actions}>
        {step > 0 && (
          <Button variant="secondary" onClick={() => setStep(step - 1)}>
            {t('glasses.wizard.back')}
          </Button>
        )}
        {step < LAST_STEP ? (
          <Button disabled={!canContinue} onClick={() => setStep(step + 1)}>
            {t('glasses.wizard.next')}
          </Button>
        ) : (
          <Button onClick={handleFinish}>{t('glasses.wizard.finish')}</Button>
        )}
        <ButtonLink variant="ghost" to={ROUTES.glassesSettings}>
          {t('glasses.wizard.cancel')}
        </ButtonLink>
      </div>
    </section>
  )
}
