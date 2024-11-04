import React from 'react'
import { styled } from '@/styles'
import BackgroundImage from '../BackgroundImage'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import CheckboxWithLabel from '../CheckboxWithLabel'
import CustomButton from '../CustomButton'
import TextWithTextLink from '../TextWithTextLink'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { useRouter } from 'next/router'


const LoginPage: React.FC = () => {
  const [rememberPassword, setRememberPassword] = React.useState(false)

  const router = useRouter()

  const handleCreateAccountRedirectClick = () => {
    router.push('/create-account')
  }

  return (
    <LoginContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png'/>
          <FormContainer
            title={translate(TranslationKeysEnum.LOGIN_TITLE)}
            description={translate(TranslationKeysEnum.LOGIN_DESCRIPTION)}
          >
            <InputField
              label={translate(TranslationKeysEnum.CNPJ)}
              placeholder="00.000.000/0000-00"
              type="text"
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
              linkTextOnClick={handleCreateAccountRedirectClick}
            />
          </FormContainer>
        </ContentWrapper>
      </MainBackground>
    </LoginContainer>
  )
}

const LoginContainer = styled('main', {
  backgroundColor: '$background',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
})

const MainBackground = styled('div', {
  backgroundColor: '$primaryColor',
  display: 'flex',
  width: '100vw',
  height: '100vh',
  flexDirection: 'column',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
  },
})

const ContentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  minHeight: '1070px',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$xxl $xl',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
    padding: '$lg $sm',
  },
})

export default LoginPage
