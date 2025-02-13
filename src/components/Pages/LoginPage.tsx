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
import { authenticateCompany, IResetCompanyPassword, IUpdateForgotCompanyPassword, resetCompanyPassword, updateCompanyTermsDate, updateForgotCompanyPassword } from '@/http/routes/company.routes'
import Loading from '../Loading';
import { AccountTypeEnum } from '@/i18n/enums/DataKeyEnum';
import { useLocale } from '../Contexts/LocaleContext';
import { useCompany } from '../Contexts/CompanyContext';
import { returnMask } from '@/utils/returnMask';
import { getSystemConfig } from '@/http/routes/system.routes';
import { ISystemConfig } from '@/interfaces/ISystemConfig';
import { UpdateForgotCompanyPasswordValidator, UpdateForgotCompanyPasswordValidatorData } from '@/validators/UpdateForgotCompanyPasswordValidator';
import { returnExpirationDateByPayType } from '@/utils/returnExpireDateByPayType';

const LoginPage: React.FC = () => {
  const { locale } = useLocale();
  const router = useRouter()
  const { setCompany } = useCompany();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoginLoaded, setIsLoginLoaded] = useState(true);
  const [isLoadedModal, setIsLoadedModal] = useState(true);
  const [formData, setFormData] = useState<LoginFormValidatorData>({
    CNPJ: '',
    password: '',
  })
  const [errors, setErrors] = useState<{ [key in keyof LoginFormValidatorData]?: string }>({})
  const [rememberPassword, setRememberPassword] = useState(false)

  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false)
  const [updateForgotCompanyPasswordFormData, setUpdateForgotCompanyPasswordFormData] = useState<UpdateForgotCompanyPasswordValidatorData>({
    CNPJ: '',
    email: '',
  })
  const [updateForgotCompanyPasswordFormErrors, setUpdateForgotCompanyPasswordFormErrors] = useState<{ [key in keyof UpdateForgotCompanyPasswordValidatorData]?: string }>({})

  const [showTermsAndConditionsModal, setShowTermsAndConditionsModal] = useState(false)
  const [systemConfig, setSystemConfig] = useState<ISystemConfig>();

  useEffect(() => {
    const savedCNPJ = localStorage.getItem('rememberedCNPJ')
    const savedPassword = localStorage.getItem('rememberedPassword')

    if (router.asPath) {
      const queryString = router.asPath.split('?')[1]
      const searchParams = new URLSearchParams(queryString);

      const token = searchParams.get('token');

      if (!!token) {
        resetPassword(token)
      }
    }

    if (savedCNPJ && savedPassword) {
      setFormData({ CNPJ: savedCNPJ, password: savedPassword })
      setRememberPassword(true)
    }
    setIsLoaded(true);
  }, [])

  const handleCreateAccountRedirectClick = () => {
    router.push('/create-account')
  }

  const resetPassword = async (token: string) => {
    try {
      const entity: IResetCompanyPassword = {
        token
      }

      await resetCompanyPassword(entity)

      handleChange('password')('')

    } catch (error) {}
  }

  const handleChange = (field: keyof LoginFormValidatorData) => (value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }))
  }

  const handleUpdateForgotCompanyPasswordFormDataChange = (field: keyof UpdateForgotCompanyPasswordValidatorData) => (value: string | boolean) => {
    setUpdateForgotCompanyPasswordFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateForgotCompanyPasswordFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleForgotPasswordSubmit = async () => {
    try {
      UpdateForgotCompanyPasswordValidator.parse(updateForgotCompanyPasswordFormData)

      const entity: IUpdateForgotCompanyPassword = {
        CNPJ: updateForgotCompanyPasswordFormData.CNPJ,
        email: updateForgotCompanyPasswordFormData.email
      }

      setIsLoadedModal(false)

      await updateForgotCompanyPassword(entity)

      setShowForgotPasswordModal(false)
      setIsLoadedModal(true)

      toast.success(translate(locale, TranslationKeysEnum.CHECK_YOUR_EMAIL))

    } catch (error) {
      setIsLoadedModal(true)
      handleZodErrors<UpdateForgotCompanyPasswordValidatorData>(locale, error, setUpdateForgotCompanyPasswordFormErrors)
    }
  }

  const forgotPasswordModal = (closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.FORGOT_PASSWORD)}
        description={translate(locale, TranslationKeysEnum.PASSWORD_RESET_LINK_SENT)}
        isModal
        hasContentFade
        closeModal={closeModal}
      >
        {!isLoadedModal ? <Box><Loading isLoading={!isLoadedModal} size='md'/></Box> :
          <>
            <InputField
              label={translate(locale, TranslationKeysEnum.CNPJ)}
              placeholder={returnMask.CNPJ}
              mask={returnMask.CNPJ}
              type='text'
              allowNumbersOnly
              maxLength={14}
              value={updateForgotCompanyPasswordFormData.CNPJ}
              onChange={handleUpdateForgotCompanyPasswordFormDataChange('CNPJ')}
              error={updateForgotCompanyPasswordFormErrors.CNPJ}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.EMAIL_LABEL)}
              placeholder="esteban_schiller@gmail.com"
              type="email"
              value={updateForgotCompanyPasswordFormData.email}
              onChange={handleUpdateForgotCompanyPasswordFormDataChange('email')}
              error={updateForgotCompanyPasswordFormErrors.email}
            />
            <CustomButton
              text={translate(locale, TranslationKeysEnum.SEND)}
              size="max"
              variant="primary"
              onClick={handleForgotPasswordSubmit}
            />
          </>
        }
      </FormContainer>
    );
  };

  const handleTermsSubmit = async () => {
    updateCompanyTermsDate().then((response) => {setSystemConfig(response); handleSubmit(); toast.success(translate(locale, TranslationKeysEnum.SUCCESS_DATA_UPDATED))}).catch(() => {})
  }

  const termsContentModal = (closeModal: () => void) => {
    if (!systemConfig || !systemConfig?.terms) {
      setIsLoaded(false)
    }

    if (!isLoaded) {
      return <Loading isLoading={!isLoaded} size='md'/>
    } else {
      return (
        <FormContainer
          title={translate(locale, TranslationKeysEnum.TERMS_AND_CONDITIONS)}
          isModal
          size='lg'
          hasContentFade
          closeModal={closeModal}
        >
          <TextBox>
            {systemConfig?.terms}
          </TextBox>
          <CustomButton
            text={translate(locale, TranslationKeysEnum.ACCEPTED)}
            size="max"
            variant="primary"
            onClick={handleTermsSubmit}
          />
        </FormContainer>
      );
    }
  };

  const handleSubmit = async () => {
    try {
      LoginFormValidator.parse(formData)

      setIsLoginLoaded(false)

      const systemConfig = await getSystemConfig()
      setSystemConfig(systemConfig)

      const authenticateCompanyResponse = await authenticateCompany(formData)
      
      const { token, company } = authenticateCompanyResponse;

      localStorage.setItem('authToken', token);
      setCompany(company);
      
      Cookies.set('company', JSON.stringify(company), { expires: 1 })
      Cookies.set('systemConfig', JSON.stringify(systemConfig), { expires: 1 })

      if (rememberPassword) {
        localStorage.setItem('rememberedCNPJ', formData.CNPJ)
        localStorage.setItem('rememberedPassword', formData.password)
      } else {
        localStorage.removeItem('rememberedCNPJ')
        localStorage.removeItem('rememberedPassword')
      }

      if (company.accountType === AccountTypeEnum.ADMIN) {
        router.push('/super/dashboard');
        return
      } else {
        if (!company?.termsDate || (new Date(systemConfig?.termsUpdateAt)) > (new Date(company?.termsDate))) {
          setShowTermsAndConditionsModal(true)
        } else {
          toast.success(translate(locale, TranslationKeysEnum.SUCCESS_LOGIN))

          if (!!company?.accessTokenActivatedAt) {
            const referenceDateNow = new Date();
            const accessTokenActivatedAt = new Date(company.accessTokenActivatedAt);
            const oneWeekLater = new Date(accessTokenActivatedAt);
            oneWeekLater.setDate(accessTokenActivatedAt.getDate() + 7);
      
            if (oneWeekLater > referenceDateNow) {
              const differenceInHours = Math.abs(
                (referenceDateNow.getTime() - accessTokenActivatedAt.getTime()) / (60 * 60 * 1000)
              );

              const differenceInDays = Math.floor(differenceInHours / 24);

              const remainingDays = 7 - differenceInDays;

              toast.success(`${translate(locale, TranslationKeysEnum.FREE_ACCESS_DAYS_AVAILABLE)} ${remainingDays}`)
              router.push('/user/dashboard')
              return
            }
          }

          if (!company?.payDate) {
            router.push('/payment')
            return
          }

          if (company?.payDate) {
            const referenceDateNow = new Date();
            const expirationDate = returnExpirationDateByPayType(company?.payDate, company?.payType || null)
      
            if (expirationDate < referenceDateNow) {
              router.push('/payment')
            } else {
              router.push('/user/dashboard')
            }
            return
          }
        }
      }

      setIsLoginLoaded(true)
    } catch (err) {
      setIsLoginLoaded(true)
      handleZodErrors<LoginFormValidatorData>(locale, err, setErrors)
    }
  }

  if (!isLoaded) return <Loading isLoading={!isLoaded} size='xl'/>;

  return (
    <LoginContainer>
      {showForgotPasswordModal && forgotPasswordModal(() => setShowForgotPasswordModal(false))}
      {showTermsAndConditionsModal && termsContentModal(() => setShowTermsAndConditionsModal(false))}
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png'/>
          <FormContainer
            title={translate(locale, TranslationKeysEnum.LOGIN_TITLE)}
            description={translate(locale, TranslationKeysEnum.LOGIN_DESCRIPTION)}
          >
            {!isLoginLoaded ? <Box><Loading isLoading size='md'/></Box> : 
              <>
                <InputField
                label={translate(locale, TranslationKeysEnum.CNPJ)}
                placeholder={returnMask.CNPJ}
                mask={returnMask.CNPJ}
                type="text"
                allowNumbersOnly
                maxLength={14}
                value={formData.CNPJ}
                onChange={handleChange('CNPJ')}
                error={errors.CNPJ}
              />
              <InputField
                label={translate(locale, TranslationKeysEnum.PASSWORD_LABEL)}
                placeholder="••••••••"
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                error={errors.password}
                linkedLabelText={translate(locale, TranslationKeysEnum.FORGOT_PASSWORD)}
                onLinkedLabelClick={() => setShowForgotPasswordModal(true)}
              />
              <CheckboxWithLabel
                label={translate(locale, TranslationKeysEnum.REMEMBER_PASSWORD)}
                clickableLabel
                align='start'
                checked={rememberPassword}
                onChange={(checked) => setRememberPassword(checked)}
                showLabel={true}
              />
              <CustomButton 
                text={translate(locale, TranslationKeysEnum.SIGN_IN_BUTTON)} 
                size="xl" 
                variant="primary" 
                onClick={handleSubmit} 
              />
              <TextWithTextLink
                label={translate(locale, TranslationKeysEnum.SIGNUP_PROMPT)}
                linkText={translate(locale, TranslationKeysEnum.CREATE_ACCOUNT_LINK)}
                linkTextOnClick={handleCreateAccountRedirectClick}
              />
            </>}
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

const TextBox = styled('span', {
  display: 'flex',
  alignItems: 'center',
  textAlign: 'justify',
  whiteSpace: 'pre-wrap', 
  marginTop: '$xxl',
  height: '100%',
})

const Box = styled('div', {
  display: 'flex',
  height: '200px',
  flexDirection: 'column',
  alignContent: 'center',
  alignItems: 'center'
})

export default LoginPage
