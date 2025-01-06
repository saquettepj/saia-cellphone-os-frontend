import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import dynamic from 'next/dynamic'
import BackgroundImage from '../BackgroundImage'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import CheckboxWithLabel from '../CheckboxWithLabel'
import CustomButton from '../CustomButton'
import TextWithTextLink from '../TextWithTextLink'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { useRouter } from 'next/router'
import { CreateAccountFormValidator, CreateAccountFormValidatorData } from '@/validators/CreateAccountFormValidator'
import { createCompany } from '@/http/routes/company.routes'
import { handleZodErrors } from '@/utils/handleZodErrors'
import { toast } from 'react-toastify'
import { useLocale } from '../Contexts/LocaleContext'
import { returnMask } from '@/utils/returnMask'
import { ISystemConfig } from '@/interfaces/ISystemConfig'
import { getSystemConfig } from '@/http/routes/system.routes'
import Loading from '../Loading'

const CreateAccountPage: React.FC = () => {
  const { locale } = useLocale();
  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false);
  const [systemConfig, setSystemConfig] = useState<ISystemConfig>();
  const [termsAndConditions, setTermsAndConditions] = useState(false)
  const [showTermsAndConditions, setShowTermsAndConditions] = useState(false)
  const [termsError, setTermsError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState<CreateAccountFormValidatorData>({
    CNPJ: '',
    email: '',
    name: '',
    password: '',
    passwordConfirmation: '',
  })
  const [errors, setErrors] = useState<{ [key in keyof CreateAccountFormValidatorData]?: string }>({})
  
  const loadSystemConfig = async () => {
      setIsLoaded(false)
      if (!systemConfig) {
        getSystemConfig().then((response) => setSystemConfig(response)).catch(() => {})
      }
      setIsLoaded(true)
    };
  
  useEffect(() => {
    loadSystemConfig()
  }, []);

  const handleChange = (field: keyof CreateAccountFormValidatorData) => (value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }))
  }

  const handleSubmit = async () => {
    try {
      CreateAccountFormValidator.parse(formData)
      if (!termsAndConditions) {
        setTermsError(translate(locale, TranslationKeysEnum.VALIDATION_TERMS_REQUIRED))
        return
      }
      setTermsError(null)

      await createCompany(formData)

      toast.success(translate(locale, TranslationKeysEnum.SUCCESS_ACCOUNT_CREATED))

      router.push('/')
    } catch (err) {
      handleZodErrors<CreateAccountFormValidatorData>(locale, err, setErrors)
    }
  }

  const handleLoginRedirectClick = () => {
    router.push('/')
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
            onClick={() => {setTermsAndConditions(true); closeModal();}}
          />
        </FormContainer>
      );
    }
  };

  return (
    <CreateAccountContainer>
      {showTermsAndConditions && termsContentModal(() => setShowTermsAndConditions(false))}
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png' />
          <FormContainer
            title={translate(locale, TranslationKeysEnum.CREATE_ACCOUNT_TITLE)}
            description={translate(locale, TranslationKeysEnum.CREATE_ACCOUNT_DESCRIPTION)}
          >
            <InputField
              label={translate(locale, TranslationKeysEnum.CNPJ)}
              placeholder={returnMask.CNPJ}
              mask={returnMask.CNPJ}
              type='text'
              allowNumbersOnly
              maxLength={14}
              value={formData.CNPJ}
              onChange={handleChange('CNPJ')}
              error={errors.CNPJ}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.EMAIL_LABEL)}
              placeholder="esteban_schiller@gmail.com"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              error={errors.email}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.COMPANY_NAME_LABEL)}
              placeholder="Esteban Schiller"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              error={errors.name}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.PASSWORD_LABEL)}
              placeholder="••••••••"
              type="password"
              disableCopyPaste
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.PASSWORD_CONFIRMATION_LABEL)}
              placeholder="••••••••"
              type="password"
              disableCopyPaste
              value={formData.passwordConfirmation}
              onChange={handleChange('passwordConfirmation')}
              error={errors.passwordConfirmation}
            />
            <CheckboxWithLabel
              align='start'
              onClickLabel={() => setShowTermsAndConditions(true)}
              label={translate(locale, TranslationKeysEnum.ACCEPT_TERMS_AND_CONDITIONS)}
              checked={termsAndConditions}
              onChange={(checked) => {
                setTermsAndConditions(checked)
                if (checked) setTermsError(null)
              }}
              error={termsError}
            />
            <CustomButton
              text={translate(locale, TranslationKeysEnum.SIGN_UP_BUTTON)}
              size="xl"
              variant="primary"
              onClick={handleSubmit}
            />
            <TextWithTextLink
              label={translate(locale, TranslationKeysEnum.SIGN_IN_PROMPT)}
              linkText={translate(locale, TranslationKeysEnum.ACCOUNT_LINK)}
              linkTextOnClick={handleLoginRedirectClick}
            />
          </FormContainer>
        </ContentWrapper>
      </MainBackground>
    </CreateAccountContainer>
  )
}

const CreateAccountContainer = styled('main', {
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
  textAlign: 'justify',
  whiteSpace: 'pre-wrap', 
  marginTop: '$xxl',
  height: '100%',
})

export default dynamic(() => Promise.resolve(CreateAccountPage), { ssr: false })
