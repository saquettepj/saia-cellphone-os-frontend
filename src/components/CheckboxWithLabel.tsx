import React from 'react'
import { styled } from '@/styles'
import ErrorText from './ErrorText'
import TextWithTextLink from './TextWithTextLink'

interface CheckboxWithLabelProps {
  label: string
  showLabel?: boolean
  clickableLabel?: boolean
  checked: boolean
  onChange: (checked: boolean) => void
  isRequired?: boolean
  error?: string | null
  linkLabel?: string
  linkText?: string
  onLinkClick?: () => void
}

const CheckboxWithLabel: React.FC<CheckboxWithLabelProps> = ({
  label,
  showLabel = true,
  clickableLabel = false,
  checked,
  onChange,
  isRequired = false,
  error,
  linkLabel,
  linkText,
  onLinkClick,
}) => {
  return (
    <CheckboxWithLabelWrapper>
      <CheckboxRow>
        <CheckboxInput
          type="checkbox"
          id="checkboxWithLabel"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        {showLabel && (
          <CheckboxLabel
            htmlFor="checkboxWithLabel"
            clickable={clickableLabel}
            onClick={clickableLabel ? () => onChange(!checked) : undefined}
          >
            {label}
          </CheckboxLabel>
        )}
        {linkLabel && linkText && onLinkClick && (
          <TextWithTextLink label={linkLabel} linkText={linkText} linkTextOnClick={onLinkClick} />
        )}
      </CheckboxRow>
      {error && <ErrorText text={error} />}
    </CheckboxWithLabelWrapper>
  )
}

const CheckboxWithLabelWrapper = styled('div', {
  alignSelf: 'start',
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$xl',
  gap: '$sm',
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
})

const CheckboxRow = styled('div', {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
})

const CheckboxInput = styled('input', {
  width: '24px',
  height: '24px',
  borderRadius: '$md',
  border: '1px solid $borderColor',
  appearance: 'none',
  cursor: 'pointer',
  '&:checked': {
    backgroundColor: '$primaryColor',
    borderColor: '$primaryColor',
  },
})

const CheckboxLabel = styled('label', {
  cursor: 'pointer',
  color: '$textPrimary',
  marginLeft: '$xs',
  variants: {
    clickable: {
      true: {
        '&:hover': {
          textDecoration: 'underline',
          color: '$linkColor'
        },
      },
      false: {
        color: '$textPrimary',
      },
    },
  },
})

export default CheckboxWithLabel
