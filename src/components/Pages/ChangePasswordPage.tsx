import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import dynamic from 'next/dynamic'
import BackgroundImage from '../BackgroundImage'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import CustomButton from '../CustomButton'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { useRouter } from 'next/router'
import { IUpdateCompanyPassword, updateCompanyPassword, verifyPasswordChangeLink } from '@/http/routes/company.routes'
import { handleZodErrors } from '@/utils/handleZodErrors'
import { toast } from 'react-toastify'
import { useLocale } from '../Contexts/LocaleContext'
import { UpdateCompanyPasswordValidator, UpdateCompanyPasswordValidatorData } from '@/validators/UpdateCompanyPasswordValidator'
import { returnMask } from '@/utils/returnMask'
import Loading from '../Loading'

const ChangePasswordPage: React.FC = () => {
  const { locale } = useLocale();
  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false);

  const updateCompanyPasswordResetObject = {CNPJ: '', currentPassword: '', newPassword: '', passwordConfirmation: ''} as UpdateCompanyPasswordValidatorData

  const [updateCompanyPasswordFormData, setUpdateCompanyPasswordFormData] = useState<UpdateCompanyPasswordValidatorData>(updateCompanyPasswordResetObject)
  const [updateCompanyPasswordFormErrors, setUpdateCompanyPasswordFormErrors] = useState<{ [key in keyof UpdateCompanyPasswordValidatorData]?: string }>({})

  useEffect(() => {
    if (router.asPath) {
      const queryString = router.asPath.split('?')[1]
      const searchParams = new URLSearchParams(queryString);

      const token = searchParams.get('token');
      
      verifyPasswordChangeLink(token).then().catch(() => { router.push('/') }).finally(() => setIsLoaded(true))
    }
  }, []);
  
  const handleUpdateCompanyPasswordFormDataChange = (field: keyof UpdateCompanyPasswordValidatorData) => (value: string) => {
    setUpdateCompanyPasswordFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyPasswordFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanyPasswordSubmit = async () => {
    try {
      UpdateCompanyPasswordValidator.parse(updateCompanyPasswordFormData)

      const entity: IUpdateCompanyPassword = {
        CNPJ: updateCompanyPasswordFormData.CNPJ,
        currentPassword: updateCompanyPasswordFormData.currentPassword,
        newPassword: updateCompanyPasswordFormData.newPassword,
        passwordConfirmation: updateCompanyPasswordFormData.passwordConfirmation,
      }

      await updateCompanyPassword(entity)

      localStorage.removeItem('authToken');
      router.push('/')

      toast.success(translate(locale, TranslationKeysEnum.COMPANY_PASSWORD_UPDATED_SUCCESSFULLY))

    } catch (error) {
      handleZodErrors<UpdateCompanyPasswordValidatorData>(locale, error, setUpdateCompanyPasswordFormErrors)
    }
  }

  if (!isLoaded) return <Loading isLoading={!isLoaded} size='xl'/>;

  return (
    <ChangePasswordPageContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png' />
          <FormContainer
            title={translate(locale, TranslationKeysEnum.PASSWORD_CHANGE_TITLE)}
            hasContentFade
          >
            <InputField
              label={translate(locale, TranslationKeysEnum.CNPJ)}
              placeholder={returnMask.CNPJ}
              mask={returnMask.CNPJ}
              type='text'
              allowNumbersOnly
              maxLength={14}
              value={updateCompanyPasswordFormData.CNPJ}
              onChange={handleUpdateCompanyPasswordFormDataChange('CNPJ')}
              error={updateCompanyPasswordFormErrors.CNPJ}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.CURRENT_PASSWORD)}
              placeholder="••••••••"
              type="password"
              value={updateCompanyPasswordFormData.currentPassword}
              onChange={handleUpdateCompanyPasswordFormDataChange('currentPassword')}
              error={updateCompanyPasswordFormErrors.currentPassword}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.NEW_PASSWORD)}
              placeholder="••••••••"
              type="password"
              value={updateCompanyPasswordFormData.newPassword}
              onChange={handleUpdateCompanyPasswordFormDataChange('newPassword')}
              error={updateCompanyPasswordFormErrors.newPassword}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.CONFIRM_NEW_PASSWORD)}
              placeholder="••••••••"
              type="password"
              disableCopyPaste
              value={updateCompanyPasswordFormData.passwordConfirmation}
              onChange={handleUpdateCompanyPasswordFormDataChange('passwordConfirmation')}
              error={updateCompanyPasswordFormErrors.passwordConfirmation}
            />
            <CustomButton
              text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
              size="max"
              variant="primary"
              onClick={handleUpdateCompanyPasswordSubmit}
            />
          </FormContainer>
        </ContentWrapper>
      </MainBackground>
    </ChangePasswordPageContainer>
  )
}

const ChangePasswordPageContainer = styled('main', {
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

export default dynamic(() => Promise.resolve(ChangePasswordPage), { ssr: false })
