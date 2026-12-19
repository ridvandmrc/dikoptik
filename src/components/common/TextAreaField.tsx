import { useId, type TextareaHTMLAttributes } from 'react'
import { FieldFrame } from './FieldFrame'
import controlStyles from './FieldControl.module.scss'

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id?: string
  label: string
  hint?: string
  error?: string
}

export function TextAreaField({ id, label, hint, error, ...textareaProps }: TextAreaFieldProps) {
  const generatedId = useId()
  return (
    <FieldFrame id={id ?? generatedId} label={label} hint={hint} error={error}>
      {(controlProps) => (
        <textarea
          {...textareaProps}
          {...controlProps}
          className={`${controlStyles.control} ${controlStyles.textarea}`}
        />
      )}
    </FieldFrame>
  )
}
