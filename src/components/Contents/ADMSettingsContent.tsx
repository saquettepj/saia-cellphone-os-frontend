import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import Loading from '../Loading'
import { useLocale } from '../Contexts/LocaleContext'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import InputField from '../InputField'
import CustomButton from '../CustomButton'
import { compareJSONObjects } from '@/utils/compareJSONObjects'
import { UpdateSystemConfigValidator, UpdateSystemConfigValidatorData } from '@/validators/UpdateSystemConfigValidator'
import { ISystemConfig } from '@/interfaces/ISystemConfig'
import { getSystemConfig, IUpdateSystemConfig, IUpdateSystemReset, systemReset, updateSystemConfig } from '@/http/routes/system.routes'
import { UpdateSystemResetValidator, UpdateSystemResetValidatorData } from '@/validators/UpdateSystemResetValidator'

interface ADMSettingsContentProps {}

const ADMSettingsContent: React.FC<ADMSettingsContentProps> = () => {
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);

  const systemConfigResetObject = {terms: '', subscriptionAgreement: '', password: ''} as UpdateSystemConfigValidatorData

  const systemResetResetObject = {password: ''} as UpdateSystemResetValidatorData

  const [updateSystemConfigFormData, setUpdateSystemConfigFormData] = useState<UpdateSystemConfigValidatorData>(systemConfigResetObject)
  const [updateSystemConfigFormErrors, setUpdateSystemConfigFormErrors] = useState<{ [key in keyof UpdateSystemConfigValidatorData]?: string }>({})

  const [updateSystemResetFormData, setUpdateSystemResetFormData] = useState<UpdateSystemResetValidatorData>(systemResetResetObject)
  const [updateSystemResetFormErrors, setUpdateSystemResetFormErrors] = useState<{ [key in keyof UpdateSystemResetValidatorData]?: string }>({})

  const [systemConfig, setSystemConfig] = useState<ISystemConfig>();

  const loadSystemConfig = async () => {
    setIsLoaded(false)
    if (!systemConfig) {
      getSystemConfig().then((response) => {setSystemConfig(response); setAllDataDependency(response)}).catch(() => {})
    }
    setIsLoaded(true)
  };

  const setAllDataDependency = (systemConfig: ISystemConfig) => {
    if (systemConfig) {
      setUpdateSystemConfigFormData({
        terms: systemConfig.terms,
        subscriptionAgreement: systemConfig.subscriptionAgreement,
        password: ''
      })
    }
  }
  
  useEffect(() => {
    loadSystemConfig()
  }, []);

  const handleSystemConfigFormDataChange = (field: keyof UpdateSystemConfigValidatorData) => (value: string) => {
    setUpdateSystemConfigFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateSystemConfigFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateSystemConfigSubmit = async () => {
    try {
      UpdateSystemConfigValidator.parse(updateSystemConfigFormData)

      if (updateSystemConfigFormData) {
        const entity: IUpdateSystemConfig = {
          terms: updateSystemConfigFormData.terms || undefined,
          subscriptionAgreement: updateSystemConfigFormData.subscriptionAgreement || undefined,
          password: updateSystemConfigFormData.password,
        }

        await updateSystemConfig(entity)

        toast.success(translate(locale, TranslationKeysEnum.SUCCESS_DATA_UPDATED))
      }

    } catch (error) {
      handleZodErrors<UpdateSystemConfigValidatorData>(locale, error, setUpdateSystemConfigFormErrors)
    }
  }

  const handleSystemResetFormDataChange = (field: keyof UpdateSystemResetValidatorData) => (value: string) => {
    setUpdateSystemResetFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateSystemResetFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateSystemResetSubmit = async () => {
    try {
      UpdateSystemResetValidator.parse(updateSystemResetFormData)

      if (updateSystemResetFormData) {
        const entity: IUpdateSystemReset = {
          password: updateSystemResetFormData.password,
        }

        await systemReset(entity)

        toast.success(translate(locale, TranslationKeysEnum.SUCCESS_DATA_UPDATED))
      }

    } catch (error) {
      handleZodErrors<UpdateSystemResetValidatorData>(locale, error, setUpdateSystemResetFormErrors)
    }
  }

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {

    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.SETTINGS_PANEL)}</DashboardTitle>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.SYSTEM_CONFIGURATION)}</ContentTitle>
          <InputField
            label={translate(locale, TranslationKeysEnum.TERMS_AND_CONDITIONS)}
            isTextArea
            value={updateSystemConfigFormData.terms || ''}
            onChange={handleSystemConfigFormDataChange('terms')}
            error={updateSystemConfigFormErrors.terms}
          />
          <InputField
            label={translate(locale, TranslationKeysEnum.SUBSCRIPTION_AGREEMENT)}
            isTextArea
            value={updateSystemConfigFormData.subscriptionAgreement || ''}
            onChange={handleSystemConfigFormDataChange('subscriptionAgreement')}
            error={updateSystemConfigFormErrors.subscriptionAgreement}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.SECRET_KEY_LABEL)}
            placeholder="••••••••"
            type="password"
            value={updateSystemConfigFormData.password || ''}
            onChange={handleSystemConfigFormDataChange('password')}
            error={updateSystemConfigFormErrors.password}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
            size="max"
            variant="primary"
            onClick={() => handleUpdateSystemConfigSubmit()}
          />
        </Content>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.SYSTEM_CLEANUP)}</ContentTitle>
          <InputField  
            label={translate(locale, TranslationKeysEnum.SECRET_KEY_LABEL)}
            placeholder="••••••••"
            type="password"
            value={updateSystemResetFormData.password || ''}
            onChange={handleSystemResetFormDataChange('password')}
            error={updateSystemResetFormErrors.password}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
            size="max"
            variant="primary"
            onClick={() => handleUpdateSystemResetSubmit()}
          />
        </Content>
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  fontFamily: '$primary',
  flexDirection: 'column',
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xxl',

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
})

const ContentTitle = styled('h2', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',

  '@media (max-width: 768px)': {
    fontSize: '$lg',
  },
})

const Content = styled('div', {
  display: 'flex',
  flexDirection: "column",
  maxWidth: '50%',
  minWidth: '600px',
  marginTop: "$xl",
  padding: "$xl",
  boxShadow: "$slim",
  borderRadius: "$lg",
  backgroundColor: '$background',

  '@media (max-width: 768px)': {
    maxWidth: '100%',
    minWidth: '100%',
  },
})

export default ADMSettingsContent


