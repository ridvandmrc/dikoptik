import { useId } from 'react'
import styles from './RangeField.module.scss'

interface RangeFieldProps {
  label: string
  description?: string
  min: number
  max: number
  step: number
  value: number
  valueText: string
  onChange: (value: number) => void
}

export function RangeField({ label, description, min, max, step, value, valueText, onChange }: RangeFieldProps) {
  const id = useId()
  const descriptionId = description ? `${id}-description` : undefined

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}
      <div className={styles.control}>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-describedby={descriptionId}
          aria-valuetext={valueText}
          onChange={(event) => onChange(Number(event.target.value))}
          className={styles.range}
        />
        <output htmlFor={id} aria-live="off" className={styles.output}>
          {valueText}
        </output>
      </div>
    </div>
  )
}
