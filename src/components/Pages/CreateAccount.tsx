import React, { useState } from 'react'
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
import { handleErrorToast } from '@/utils/handleErrorToast'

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
  const [termsError, setTermsError] = useState<string | null>(null)

  const router = useRouter()

  const handleChange = (field: keyof CreateAccountFormValidatorData) => (value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }))
  }

  const handleSubmit = async () => {
    try {
      CreateAccountFormValidator.parse(formData)
      if (!termsAndConditions) {
        setTermsError(translate(TranslationKeysEnum.VALIDATION_TERMS_REQUIRED))
        return
      }
      setTermsError(null)

      await createCompany(formData)

      toast.success(translate(TranslationKeysEnum.SUCCESS_ACCOUNT_CREATED))

      router.push('/')
    } catch (err) {
      handleZodErrors<CreateAccountFormValidatorData>(err, setErrors)
      handleErrorToast(err)
    }
  }

  const handleLoginRedirectClick = () => {
    router.push('/')
  }

  return (
    <CreateAccountContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png' />
          <FormContainer
            title={translate(TranslationKeysEnum.CREATE_ACCOUNT_TITLE)}
            description={translate(TranslationKeysEnum.CREATE_ACCOUNT_DESCRIPTION)}
          >
            <InputField
              label={translate(TranslationKeysEnum.CNPJ)}
              placeholder="00.000.000/0000-00"
              type='text'
              allowNumbersOnly
              maxLength={14}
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
              disableCopyPaste
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
            />
            <InputField
              label={translate(TranslationKeysEnum.PASSWORD_CONFIRMATION_LABEL)}
              placeholder="••••••••"
              type="password"
              disableCopyPaste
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

export default dynamic(() => Promise.resolve(CreateAccountPage), { ssr: false })
