import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import { CalibrationWizard } from '../components/calibration/CalibrationWizard'

export function CalibrationPage() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeading title={t('glasses.wizard.title')} subtitle={t('glasses.wizard.subtitle')} />
      <CalibrationWizard />
    </>
  )
}
