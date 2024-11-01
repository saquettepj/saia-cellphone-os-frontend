import React from 'react'
import { styled } from '@/styles'

interface InputFieldProps {
  label?: string
  placeholder: string
  type: string
}

const InputField: React.FC<InputFieldProps> = ({ label, placeholder, type }) => {
  return (
    <InputWrapper>
      {label && <InputLabel>{label}</InputLabel>}
      <StyledInput type={type} placeholder={placeholder} />
    </InputWrapper>
  )
}

const InputWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$md',
})

const InputLabel = styled('label', {
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  marginBottom: '$sm',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
})

const StyledInput = styled('input', {
  borderRadius: '$md',
  backgroundColor: '$subtleBackground',
  color: '$mutedText',
  letterSpacing: '-0.06px',
  padding: '$xl',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
  border: '1px solid $borderColor',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
    paddingRight: '$lg',
  },
})

export default InputField
