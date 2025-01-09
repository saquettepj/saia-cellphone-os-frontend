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
import { getSystemConfig, IUpdateSystemConfig, updateSystemConfig } from '@/http/routes/system.routes'

interface ADMSettingsContentProps {}

const ADMSettingsContent: React.FC<ADMSettingsContentProps> = () => {
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);

  const systemConfigResetObject = {terms: '', password: ''} as UpdateSystemConfigValidatorData

  const [updateSystemConfigFormData, setUpdateSystemConfigFormData] = useState<UpdateSystemConfigValidatorData>(systemConfigResetObject)
  const [updateSystemConfigFormErrors, setUpdateSystemConfigFormErrors] = useState<{ [key in keyof UpdateSystemConfigValidatorData]?: string }>({})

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
          password: updateSystemConfigFormData.password,
        }

        await updateSystemConfig(entity)

        toast.success(translate(locale, TranslationKeysEnum.SUCCESS_DATA_UPDATED))
      }

    } catch (error) {
      handleZodErrors<UpdateSystemConfigValidatorData>(locale, error, setUpdateSystemConfigFormErrors)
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
})

const ContentTitle = styled('h2', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',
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
  backgroundColor: '$background'
})

export default ADMSettingsContent


