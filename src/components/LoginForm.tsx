import React from 'react'
import { styled } from '@/styles'
import InputField from './InputField'
import RememberPassword from './RememberPassword'
import { LoginPageTextsENUM } from '@/i18n/enums/LoginPageTextsENUM'
import { translate } from '@/i18n/translate'

const LoginForm: React.FC = () => {
  return (
    <FormContainer>
      <FormTitle>{translate(LoginPageTextsENUM.LOGIN_TITLE)}</FormTitle>
      <FormDescription>{translate(LoginPageTextsENUM.LOGIN_DESCRIPTION)}</FormDescription>
      <InputField label={translate(LoginPageTextsENUM.EMAIL_LABEL)} placeholder="esteban_schiller@gmail.com" type="email" />
      <PasswordSection>
        <PasswordLabel>{translate(LoginPageTextsENUM.PASSWORD_LABEL)}</PasswordLabel>
        <ForgotPassword>{translate(LoginPageTextsENUM.FORGOT_PASSWORD)}</ForgotPassword>
      </PasswordSection>
      <InputField type="password" placeholder="••••••••" />
      <RememberPassword />
      <SignInButton>{translate(LoginPageTextsENUM.SIGN_IN_BUTTON)}</SignInButton>
      <CreateAccountSection>
        <NoAccountText>{translate(LoginPageTextsENUM.SIGNUP_PROMPT)}</NoAccountText>
        <CreateAccountLink>{translate(LoginPageTextsENUM.CREATE_ACCOUNT_LINK)}</CreateAccountLink>
      </CreateAccountSection>
    </FormContainer>
  )
}

const FormContainer = styled('form', {
  position: 'relative',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '6px 6px 54px rgba(0, 0, 0, 0.029)',
  border: '1px solid $borderColor',
  display: 'flex',
  width: '630px',
  maxWidth: '100%',
  flexDirection: 'column',
  margin: '0 0 -28px 25px',
  padding: '$xxl $xl',
  '@media (max-width: 991px)': {
    marginBottom: '$sm',
    padding: '0 $sm',
  },
})

const FormTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  alignSelf: 'center',
  fontWeight: 700,
  fontSize: '$xl',
  fontFamily: '$primary',
})

const FormDescription = styled('p', {
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  alignSelf: 'center',
  marginTop: '$md',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
})

const PasswordSection = styled('div', {
  display: 'flex',
  marginTop: '$xxl',
  gap: '$lg',
  color: '$textPrimary',
  letterSpacing: '-0.06px',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
  },
})

const PasswordLabel = styled('label', {
  backgroundBlendMode: 'normal',
})

const ForgotPassword = styled('a', {
  backgroundBlendMode: 'normal',
  textAlign: 'right',
  cursor: 'pointer',
  color: '$linkColor',
})

const SignInButton = styled('button', {
  borderRadius: '$md',
  backgroundColor: '$primaryColor',
  alignSelf: 'center',
  marginTop: '$xxl',
  width: '418px',
  maxWidth: '100%',
  color: '$background',
  textAlign: 'center',
  letterSpacing: '-0.07px',
  padding: '$md $xxl',
  fontWeight: 700,
  fontSize: '20px',
  fontFamily: '$primary',
  border: 'none',
  cursor: 'pointer',
  '@media (max-width: 991px)': {
    marginTop: '$xl',
    padding: '$md $lg',
  },
})

const CreateAccountSection = styled('div', {
  alignSelf: 'center',
  display: 'flex',
  marginTop: '$sm',
  width: '418px',
  maxWidth: '100%',
  gap: '$xs',
  textAlign: 'right',
  letterSpacing: '-0.06px',
  fontSize: '$lg',
  fontFamily: '$primary',
})

const NoAccountText = styled('span', {
  color: '$textPrimary',
  fontWeight: 600,
  flexGrow: 1,
})

const CreateAccountLink = styled('a', {
  color: '$linkColor',
  textAlign: 'center',
  fontWeight: 700,
  flexGrow: 1,
  cursor: 'pointer',
})

export default LoginForm
