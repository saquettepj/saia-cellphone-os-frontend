import React, { useState } from 'react'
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
import { parseZodErrors } from '@/utils/parseZodErrors'
import { ZodError } from 'zod'
import { CreateAccountFormValidator, CreateAccountFormValidatorData } from '@/validators/CreateAccountFormValidator'
import { createCompany } from '@/http/routes/company.routes'

const CreateAccountPage: React.FC = () => {
  const [formData, setFormData] = useState<CreateAccountFormValidatorData>({
    CNPJ: '',
    email: '',
    name: '',
    password: '',
    passwordConfirmation: '',
  })
  const [errors, setErrors] = useState<{ [key in keyof CreateAccountFormValidatorData]?: string }>({})
  const [termsAndConditions, setTermsAndConditions] = useState(false)
  const [termsError, setTermsError] = useState<string | null >(null)

  const router = useRouter()

  const handleChange = (field: keyof CreateAccountFormValidatorData) => (value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }))
  }

  const handleSubmit = () => {
    try {
      CreateAccountFormValidator.parse(formData)
      if (!termsAndConditions) {
        setTermsError(translate(TranslationKeysEnum.VALIDATION_TERMS_REQUIRED))
        return
      }
      setTermsError(null)
      createCompany(formData)
    } catch (err) {
      if (err instanceof ZodError) {
        const fieldErrors = parseZodErrors(err)
        setErrors(fieldErrors)
      }
    }
  }

  const handleLoginRedirectClick = () => {
    router.push('/')
  }

  return (
    <CreateAccountContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png'/>
          <FormContainer
            title={translate(TranslationKeysEnum.CREATE_ACCOUNT_TITLE)}
            description={translate(TranslationKeysEnum.CREATE_ACCOUNT_DESCRIPTION)}
          >
            <InputField
              label={translate(TranslationKeysEnum.CNPJ)}
              placeholder="00.000.000/0000-00"
              type="text"
              value={formData.CNPJ}
              onChange={handleChange('CNPJ')}
              error={errors.CNPJ}
            />
            <InputField
              label={translate(TranslationKeysEnum.EMAIL_LABEL)}
              placeholder="esteban_schiller@gmail.com"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              error={errors.email}
            />
            <InputField
              label={translate(TranslationKeysEnum.COMPANY_NAME_LABEL)}
              placeholder="Esteban Schiller"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              error={errors.name}
            />
            <InputField
              label={translate(TranslationKeysEnum.PASSWORD_LABEL)}
              placeholder="••••••••"
              type="password"
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
            />
            <InputField
              label={translate(TranslationKeysEnum.PASSWORD_CONFIRMATION_LABEL)}
              placeholder="••••••••"
              type="password"
              value={formData.passwordConfirmation}
              onChange={handleChange('passwordConfirmation')}
              error={errors.passwordConfirmation}
            />
            <CheckboxWithLabel
              label={translate(TranslationKeysEnum.TERMS_AND_CONDITIONS)}
              checked={termsAndConditions}
              onChange={(checked) => {
                setTermsAndConditions(checked)
                if (checked) setTermsError(null)
              }}
              isRequired={true}
              error={termsError}
            />
            <CustomButton 
              text={translate(TranslationKeysEnum.SIGN_UP_BUTTON)} 
              size="xl" 
              variant="primary" 
              onClick={handleSubmit} 
            />
            <TextWithTextLink
              label={translate(TranslationKeysEnum.SIGN_IN_PROMPT)}
              linkText={translate(TranslationKeysEnum.ACCOUNT_LINK)}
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

export default CreateAccountPage
