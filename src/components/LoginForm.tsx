import React from 'react'
import { styled } from '@/styles'
import InputField from './InputField'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import CheckboxWithLabel from './CheckboxWithLabel'
import FormContainer from './FormContainer'
import CustomButton from './CustomButton'
import TextWithTextLink from './TextWithTextLink'

const LoginForm: React.FC = () => {
  const [rememberPassword, setRememberPassword] = React.useState(false)

  return (
    <FormContainer
      title={translate(TranslationKeysEnum.LOGIN_TITLE)}
      description={translate(TranslationKeysEnum.LOGIN_DESCRIPTION)}
    >
      <InputField
        label={translate(TranslationKeysEnum.EMAIL_LABEL)}
        placeholder="esteban_schiller@gmail.com"
        type="email"
      />
      <InputField
        label={translate(TranslationKeysEnum.PASSWORD_LABEL)}
        placeholder="••••••••"
        type="password"
        linkedLabelText={translate(TranslationKeysEnum.FORGOT_PASSWORD)}
        onLinkedLabelClick={() => {
          console.log('Forgot password clicked')
        }}
      />
      <CheckboxWithLabel
        label={translate(TranslationKeysEnum.REMEMBER_PASSWORD)}
        checked={rememberPassword}
        onChange={setRememberPassword}
        showLabel={true}
        clickableLabel={true}
      />
      <CustomButton 
        text={translate(TranslationKeysEnum.SIGN_IN_BUTTON)} 
        size="xl" 
        variant="primary" 
        onClick={() => console.log('Sign In clicked')} 
      />
      <TextWithTextLink
        label={translate(TranslationKeysEnum.SIGNUP_PROMPT)}
        linkText={translate(TranslationKeysEnum.CREATE_ACCOUNT_LINK)}
        linkTextOnClick={() => console.log('Create account clicked')}
      />
    </FormContainer>
  )
}

export default LoginForm
