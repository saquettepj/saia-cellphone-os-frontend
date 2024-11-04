import React from 'react'
import { styled } from '@/styles'

interface CheckboxWithLabelProps {
  label: string
  showLabel?: boolean
  clickableLabel?: boolean
  checked: boolean
  onChange: (checked: boolean) => void
}

const CheckboxWithLabel: React.FC<CheckboxWithLabelProps> = ({
  label,
  showLabel = true,
  clickableLabel = true,
  checked,
  onChange
}) => {
  return (
    <CheckboxWithLabelWrapper>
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
    </CheckboxWithLabelWrapper>
  )
}

const CheckboxWithLabelWrapper = styled('div', {
  alignSelf: 'start',
  display: 'flex',
  marginTop: '$xl',
  gap: '$sm',
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  alignItems: 'center',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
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
