import React, { useState, useEffect } from 'react'
import Cookies from 'js-cookie';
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
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import { LoginFormValidatorData, LoginFormValidator } from '@/validators/LoginFormValidator'
import { authenticateCompany } from '@/http/routes/company.routes'
import Loading from '../Loading';

const LoginPage: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState<LoginFormValidatorData>({
    CNPJ: '',
    password: '',
  })
  const [errors, setErrors] = useState<{ [key in keyof LoginFormValidatorData]?: string }>({})
  const [rememberPassword, setRememberPassword] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const savedCNPJ = localStorage.getItem('rememberedCNPJ')
    const savedPassword = localStorage.getItem('rememberedPassword')
    if (savedCNPJ && savedPassword) {
      setFormData({ CNPJ: savedCNPJ, password: savedPassword })
      setRememberPassword(true)
    }
    setIsLoaded(true);
  }, [])

  const handleChange = (field: keyof LoginFormValidatorData) => (value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }))
  }

  const handleSubmit = async () => {
    try {
      LoginFormValidator.parse(formData)

      const authenticateCompanyResponse = await authenticateCompany(formData)
      
      const { token, company } = authenticateCompanyResponse;

      localStorage.setItem('authToken', token);
      Cookies.set('company', JSON.stringify(company), { expires: 1 })

      toast.success(translate(TranslationKeysEnum.SUCCESS_LOGIN))

      if (rememberPassword) {
        localStorage.setItem('rememberedCNPJ', formData.CNPJ)
        localStorage.setItem('rememberedPassword', formData.password)
      } else {
        localStorage.removeItem('rememberedCNPJ')
        localStorage.removeItem('rememberedPassword')
      }
      console.log(0)
      if (company.accountType === 'ADMIN') {
        console.log(1)
        router.push('/super/dashboard');
      } else {
        router.push('/');
      }

    } catch (err) {
      handleZodErrors<LoginFormValidatorData>(err, setErrors)
    }
  }

  const handleCreateAccountRedirectClick = () => {
    router.push('/create-account')
  }

  if (!isLoaded) return <Loading isLoading={!isLoaded} size='xl'/>;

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
              allowNumbersOnly
              maxLength={14}
              value={formData.CNPJ}
              onChange={handleChange('CNPJ')}
              error={errors.CNPJ}
            />
            <InputField
              label={translate(TranslationKeysEnum.PASSWORD_LABEL)}
              placeholder="••••••••"
              type="password"
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
              linkedLabelText={translate(TranslationKeysEnum.FORGOT_PASSWORD)}
              onLinkedLabelClick={() => {
                console.log('Forgot password clicked')
              }}
            />
            <CheckboxWithLabel
              label={translate(TranslationKeysEnum.REMEMBER_PASSWORD)}
              checked={rememberPassword}
              onChange={(checked) => setRememberPassword(checked)}
              showLabel={true}
              clickableLabel={true}
            />
            <CustomButton 
              text={translate(TranslationKeysEnum.SIGN_IN_BUTTON)} 
              size="xl" 
              variant="primary" 
              onClick={handleSubmit} 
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
  width: '100%',
  height: '100%',
  flexDirection: 'column',
})

const MainBackground = styled('div', {
  backgroundColor: '$primaryColor',
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
})

const ContentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$xxl $xl',
})

export default LoginPage
