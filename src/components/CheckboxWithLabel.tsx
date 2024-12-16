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
  error?: string | null
  linkLabel?: string
  linkText?: string
  onLinkClick?: () => void
  marginTop?: 'md' | 'xl' | 'xxl'
}

const CheckboxWithLabel: React.FC<CheckboxWithLabelProps> = ({
  label,
  showLabel = true,
  clickableLabel = false,
  checked,
  onChange,
  error,
  linkLabel,
  linkText,
  onLinkClick,
  marginTop = 'xl',
}) => {
  const handleLabelClick = (e: React.MouseEvent<HTMLLabelElement>) => {
    if (!clickableLabel) {
      e.preventDefault();
    }
  };

  return (
    <CheckboxWithLabelWrapper marginTop={marginTop}>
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
            onClick={handleLabelClick}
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
  display: 'flex',
  alignSelf: 'flex-start',
  flexDirection: 'column',
  gap: '$sm',
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',

  variants: {
    marginTop: {
      md: { marginTop: '$md' },
      xl: { marginTop: '$xl' },
      xxl: { marginTop: '$xxl' },
    },
  },
})

const CheckboxRow = styled('div', {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
})

const CheckboxInput = styled('input', {
  display: 'flex',
  alignItems: 'center',
  alignContent: 'center',
  justifyContent: 'center',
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
  '&::after': {
    display: 'flex',
    content: '""',
    width: '14px',
    height: '14px',
    backgroundImage: 'url("/images/checkWhite.png")',
    backgroundSize: 'contain',
    backgroundRepeat: 'no-repeat'
  },
})

const CheckboxLabel = styled('label', {
  cursor: 'pointer',
  color: '$textPrimary',
  marginTop: '3px',
  marginLeft: '$xs',
  variants: {
    clickable: {
      true: {
        '&:hover': {
          textDecoration: 'underline',
          color: '$linkColor',
        },
      },
      false: {
        cursor: 'default',
        color: '$textPrimary',
      },
    },
  },
})

export default CheckboxWithLabel
