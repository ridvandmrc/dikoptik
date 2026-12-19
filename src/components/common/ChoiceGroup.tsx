import { useId } from 'react'
import styles from './ChoiceGroup.module.scss'

export interface ChoiceOption<Value extends string> {
  value: Value
  label: string
}

interface ChoiceGroupProps<Value extends string> {
  legend: string
  description?: string
  options: readonly ChoiceOption<Value>[]
  value: Value
  onChange: (value: Value) => void
}

// A native radio group: arrow keys move between options and the selected one is announced.
export function ChoiceGroup<Value extends string>({
  legend,
  description,
  options,
  value,
  onChange,
}: ChoiceGroupProps<Value>) {
  const name = useId()
  const descriptionId = description ? `${name}-description` : undefined

  return (
    <fieldset className={styles.group} aria-describedby={descriptionId}>
      <legend className={styles.legend}>{legend}</legend>
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className={styles.radio}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
