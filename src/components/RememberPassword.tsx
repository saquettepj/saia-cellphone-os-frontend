import React from 'react'
import { styled } from '@/styles'
import { translate } from '@/i18n/translate'
import { LoginPageTextsENUM } from '@/i18n/enums/LoginPageTextsENUM'

const RememberPassword: React.FC = () => {
  return (
    <RememberPasswordWrapper>
      <CheckboxInput type="checkbox" id="rememberPassword" />
      <RememberPasswordLabel htmlFor="rememberPassword">
        {translate(LoginPageTextsENUM.REMEMBER_PASSWORD)}
      </RememberPasswordLabel>
    </RememberPasswordWrapper>
  )
}

const RememberPasswordWrapper = styled('div', {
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

const RememberPasswordLabel = styled('label', {
  cursor: 'pointer',
})

export default RememberPassword
