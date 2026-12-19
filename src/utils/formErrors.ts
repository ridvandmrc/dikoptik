import type { ErrorSummaryItem } from '../components/common/ErrorSummary'
import type { FieldErrors } from '../hooks/useForm'
import type { TranslationKey, TranslationParams } from '../i18n/translate'

interface SummaryOptions<Field extends string> {
  fieldIds: Record<Field, string>
  errors: FieldErrors<Field>
  formError: TranslationKey | null
  translate: (key: TranslationKey, params?: TranslationParams) => string
}

// Lists field errors in form order, followed by an error that belongs to the whole form.
export function buildSummaryItems<Field extends string>({
  fieldIds,
  errors,
  formError,
  translate,
}: SummaryOptions<Field>): ErrorSummaryItem[] {
  const fieldItems = (Object.keys(fieldIds) as Field[]).flatMap((field) => {
    const key = errors[field]
    return key ? [{ fieldId: fieldIds[field], message: translate(key) }] : []
  })
  const formItems = formError ? [{ message: translate(formError) }] : []
  return [...fieldItems, ...formItems]
}
