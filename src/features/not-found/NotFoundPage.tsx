import { ROUTES } from '../../app/routes/paths'
import { MAIN_CONTENT_ID, SkipLink } from '../../components/accessibility/SkipLink'
import { ButtonLink } from '../../components/common/ButtonLink'
import { PageHeading } from '../../components/common/PageHeading'
import { useTranslation } from '../../hooks/useTranslation'
import styles from './NotFoundPage.module.scss'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <>
      <SkipLink />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
        <PageHeading title={t('notFound.title')} subtitle={t('notFound.description')} />
        <div>
          <ButtonLink to={ROUTES.dashboard}>{t('notFound.back')}</ButtonLink>
        </div>
      </main>
    </>
  )
}
