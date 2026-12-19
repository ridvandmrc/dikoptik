import type { ReactNode } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import type { AsyncResource } from '../../hooks/useAsyncResource'
import { Alert } from './Alert'
import { Button } from './Button'
import { LoadingState } from './LoadingState'
import styles from './AsyncContent.module.scss'

interface AsyncContentProps<Data> {
  resource: AsyncResource<Data>
  children: (data: Data) => ReactNode
}

// Renders the loading, error and success states of a resource consistently.
export function AsyncContent<Data>({ resource, children }: AsyncContentProps<Data>) {
  const { t } = useTranslation()
  const { state, retry } = resource

  if (state.status === 'loading') return <LoadingState />

  if (state.status === 'error') {
    return (
      <Alert tone="error" role="alert" title={t('common.error.title')}>
        <p>{t('common.error.description')}</p>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={retry}>
            {t('common.error.retry')}
          </Button>
        </div>
      </Alert>
    )
  }

  return <>{children(state.data)}</>
}
