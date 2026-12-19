import { CircleAlert } from 'lucide-react'
import { useId, type InputHTMLAttributes } from 'react'
import { Icon } from './Icon'
import styles from './CheckboxField.module.scss'

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> {
  id?: string
  label: string
  description?: string
  error?: string
}

// Also used for on/off settings: a native checkbox is announced with its state by every screen reader.
export function CheckboxField({ id, label, description, error, ...inputProps }: CheckboxFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const descriptionId = description ? `${fieldId}-description` : undefined
  const errorId = error ? `${fieldId}-error` : undefined
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={styles.field}>
      <input
        {...inputProps}
        id={fieldId}
        type="checkbox"
        className={styles.checkbox}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
      />
      <div className={styles.text}>
        <label htmlFor={fieldId} className={styles.label}>
          {label}
        </label>
        {description && (
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        )}
        {error && (
          <p id={errorId} className={styles.error}>
            <Icon icon={CircleAlert} size="sm" />
            <span>{error}</span>
          </p>
        )}
      </div>
    </div>
  )
}
