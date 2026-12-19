import { Eye, EyeOff } from 'lucide-react'
import { useId, useState, type InputHTMLAttributes } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import { Button } from './Button'
import { FieldFrame } from './FieldFrame'
import { Icon } from './Icon'
import controlStyles from './FieldControl.module.scss'
import styles from './PasswordField.module.scss'

interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> {
  id?: string
  label: string
  hint?: string
  error?: string
}

export function PasswordField({ id, label, hint, error, ...inputProps }: PasswordFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const [visible, setVisible] = useState(false)
  const { t } = useTranslation()

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error}>
      {(controlProps) => (
        <div className={styles.row}>
          <input
            {...inputProps}
            {...controlProps}
            type={visible ? 'text' : 'password'}
            className={controlStyles.control}
          />
          <Button variant="secondary" aria-controls={fieldId} onClick={() => setVisible((current) => !current)}>
            <Icon icon={visible ? EyeOff : Eye} size="sm" />
            {visible ? t('password.hide') : t('password.show')}
          </Button>
        </div>
      )}
    </FieldFrame>
  )
}
