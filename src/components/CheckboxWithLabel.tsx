import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import ErrorText from './ErrorText'
import TextWithTextLink from './TextWithTextLink'
import OverFlowTextView from './OverFlowTextView'

interface CheckboxWithLabelProps {
  label: string
  showLabel?: boolean
  clickableLabel?: boolean
  onClickLabel?: () => void
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string | null
  linkLabel?: string
  linkText?: string
  onLinkClick?: () => void
  marginTop?: 'none' | 'md' | 'xl' | 'xxl'
  align?: 'start' | 'end' | 'center',
  disabled?: boolean;
}

const CheckboxWithLabel: React.FC<CheckboxWithLabelProps> = ({
  label,
  showLabel = true,
  clickableLabel = false,
  align = 'center',
  checked,
  onChange,
  onClickLabel,
  error,
  linkLabel,
  linkText,
  onLinkClick,
  marginTop = 'xl',
  disabled = false
}) => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 1980);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleLabelClick = (e: React.MouseEvent<HTMLLabelElement>) => {
    e.preventDefault();
    
    if (clickableLabel && !onClickLabel) {
      onChange(!checked);
    } else if (!!onClickLabel) {
      onClickLabel();
    }
  };

  return (
    <CheckboxWithLabelWrapper marginTop={marginTop} align={align} disabled={disabled}>
      <CheckboxRow>
        <CheckboxInput
          type="checkbox"
          id="checkboxWithLabel"
          checked={checked}
          onChange={(e) => !disabled && onChange(e.target.checked)}
          disabled={disabled}
        />
        {showLabel && (
          <CheckboxLabel
            htmlFor="checkboxWithLabel"
            clickable={(clickableLabel || !!onClickLabel) && !disabled}
            onClick={!disabled ? handleLabelClick : undefined}
            disabled={disabled}
          >
            <OverFlowTextView value={label} maxLength={30} size={'md'} fontSize={isMobile ? 'sm' : 'md'}/>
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
  flexDirection: 'column',
  gap: '$sm',
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  fontWeight: 600,
  fontFamily: '$primary',
  alignSelf: 'center',

  variants: {
    disabled: {
      true: {
        opacity: 0.5,
        cursor: 'not-allowed',
        backgroundColor: '$disabledBackground',
        borderColor: '$disabledBorder',
      },
    },
    align: {
      start: {
        alignSelf: 'start',
      },
      end: {
        alignSelf: 'end',
      },
      center: {
        alignSelf: 'center',
      },
    },
    marginTop: {
      none: { marginTop: 0 },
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
  minWidth: '24px',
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
    backgroundRepeat: 'no-repeat',
  },
  variants: {
    disabled: {
      true: {
        cursor: 'not-allowed',
      },
    },
  },
})

const CheckboxLabel = styled('label', {
  cursor: 'pointer',
  color: '$textPrimary',
  marginTop: '3px',
  marginLeft: '$xs',
  variants: {
    disabled: {
      true: {
        cursor: 'not-allowed',
      },
    },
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
