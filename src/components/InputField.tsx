import React from 'react'
import { styled } from '@/styles'

interface InputFieldProps {
  label?: string
  placeholder: string
  type: string
  showLabel?: boolean
  linkedLabelText?: string
  onLinkedLabelClick?: () => void
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  type,
  showLabel = true,
  linkedLabelText,
  onLinkedLabelClick,
}) => {
  return (
    <InputWrapper>
    <InputRow>
      {showLabel && label && <InputLabel>{label}</InputLabel>}
      {linkedLabelText && onLinkedLabelClick && (
          <LinkedLabel onClick={onLinkedLabelClick}>
            {linkedLabelText}
          </LinkedLabel>
        )}
    </InputRow>
      <InputRow>
        <StyledInput type={type} placeholder={placeholder} />
      </InputRow>
    </InputWrapper>
  )
}

const InputWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$xxl',
  width: '100%',
})

const InputLabel = styled('label', {
  color: '$textPrimary',
  opacity: '80%',
  letterSpacing: '-0.06px',
  marginBottom: '$xs',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
})

const InputRow = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  position: 'relative',
})

const StyledInput = styled('input', {
  borderRadius: '$md',
  backgroundColor: '$subtleBackground',
  color: '$textSecondary',
  letterSpacing: '-0.06px',
  padding: '$md $lg',
  fontWeight: 600,
  fontSize: '$md',
  fontFamily: '$primary',
  border: '1px solid $borderColor',
  flexGrow: 1,
  '&::placeholder': {
    color: '$mutedText',
  },
  '@media (max-width: 991px)': {
    maxWidth: '100%',
  },
})

const LinkedLabel = styled('a', {
  float: 'right',
  right: '10px',
  transform: 'translateY(-50%)',
  color: '$linkColor',
  fontFamily: '$primary',
  fontWeight: 600,
  cursor: 'pointer',
  textDecoration: 'none',
  '&:hover': {
    textDecoration: 'underline',
  },
})

export default InputField
