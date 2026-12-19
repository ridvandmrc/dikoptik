import { useId, type InputHTMLAttributes } from 'react'
import { FieldFrame } from './FieldFrame'
import controlStyles from './FieldControl.module.scss'

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id?: string
  label: string
  hint?: string
  error?: string
}

export function TextField({ id, label, hint, error, ...inputProps }: TextFieldProps) {
  const generatedId = useId()
  return (
    <FieldFrame id={id ?? generatedId} label={label} hint={hint} error={error}>
      {(controlProps) => (
        <input {...inputProps} {...controlProps} className={controlStyles.control} />
      )}
    </FieldFrame>
  )
}
