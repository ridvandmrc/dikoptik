import { AsyncContent } from '../../../components/common/AsyncContent'
import { useAsyncResource } from '../../../hooks/useAsyncResource'
import { useTranslation } from '../../../hooks/useTranslation'
import { useAuthStore } from '../../../store/authStore'
import { getFirstName } from '../../../utils/format'
import { mockGamesService } from '../../games/services/gamesService'
import { CategoryTile } from '../components/CategoryTile'
import { WelcomeBanner } from '../components/WelcomeBanner'
import styles from './DashboardPage.module.scss'

export function DashboardPage() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.currentUser)
  const categories = useAsyncResource(mockGamesService.getCategorySummaries)

  return (
    <div className={styles.page}>
      <WelcomeBanner name={getFirstName(user?.fullName ?? '')} />

      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="visually-hidden">
          {t('dashboard.categories.title')}
        </h2>
        <AsyncContent resource={categories}>
          {(summaries) => (
            <ul className={styles.categories}>
              {summaries.map(({ category }) => (
                <li key={category.id}>
                  <CategoryTile category={category} />
                </li>
              ))}
            </ul>
          )}
        </AsyncContent>
      </section>
    </div>
  )
}
