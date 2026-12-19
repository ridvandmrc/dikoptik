import { useCallback, useState, type FormEvent } from 'react'
import type { TranslationKey } from '../i18n/translate'

export type FieldErrors<Field extends string> = Partial<Record<Field, TranslationKey>>

interface SubmitFeedback<Field extends string> {
  errors: FieldErrors<Field>
  formError: TranslationKey | null
  // Increments on every failed submit so the error summary is focused again each time.
  attempt: number
}

interface UseFormOptions<Values, Field extends string> {
  initialValues: Values
  validate: (values: Values) => FieldErrors<Field>
  onSubmit: (values: Values) => Promise<void>
  mapSubmitError: (error: unknown) => TranslationKey
}

export function useForm<Values extends Record<Field, string | boolean>, Field extends string>({
  initialValues,
  validate,
  onSubmit,
  mapSubmitError,
}: UseFormOptions<Values, Field>) {
  const [values, setValues] = useState<Values>(initialValues)
  const [feedback, setFeedback] = useState<SubmitFeedback<Field>>({ errors: {}, formError: null, attempt: 0 })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const setValue = useCallback(<Key extends Field>(field: Key, value: Values[Key]) => {
    setValues((current) => ({ ...current, [field]: value }))
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const errors = validate(values)
    if (Object.keys(errors).length > 0) {
      setFeedback((current) => ({ errors, formError: null, attempt: current.attempt + 1 }))
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(values)
      setFeedback((current) => ({ errors: {}, formError: null, attempt: current.attempt }))
    } catch (error) {
      setFeedback((current) => ({ errors: {}, formError: mapSubmitError(error), attempt: current.attempt + 1 }))
    } finally {
      setIsSubmitting(false)
    }
  }

  return { values, setValue, handleSubmit, isSubmitting, ...feedback }
}
