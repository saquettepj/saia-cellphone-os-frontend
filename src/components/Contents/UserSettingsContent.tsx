import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { changePasswordSendEmailRequest, getCompany, IUpdateCompany, IUpdateCompanyHasCost, IUpdateCompanyPassword, IUpdateCompanyTerms, IUpdateCompanyTextMessage, updateCompany, updateCompanyHasCost, updateCompanyPassword, updateCompanyTerms, updateCompanyTextMessage } from '@/http/routes/company.routes'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { useLocale } from '../Contexts/LocaleContext'
import { useCompany } from '../Contexts/CompanyContext'
import { createCompanyAddress, IUpdateCompanyAddress, updateCompanyAddress } from '@/http/routes/address.routes'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import GridContentWrapper from '../GridContentWrapper'
import InputField from '../InputField'
import CustomButton from '../CustomButton'
import { returnMask } from '@/utils/returnMask'
import { AccountPayTypeEnum, BrazilStatesEnum } from '@/i18n/enums/DataKeyEnum'
import SelectFieldEnum from '../SelectFieldEnum'
import { fetchAddressByCep } from '@/http/routes/external.routes'
import { CreateCompanyAddressValidator, CreateCompanyAddressValidatorData } from '@/validators/CreateCompanyAddressValidator'
import { UpdateCompanyConfigValidator, UpdateCompanyConfigValidatorData } from '@/validators/UpdateCompanyConfigValidator'
import CheckboxWithLabel from '../CheckboxWithLabel'
import Separator from '../Separator'
import { UpdateCompanyValidator, UpdateCompanyValidatorData } from '@/validators/UpdateCompanyValidator'
import { UpdateCompanyTermsValidator, UpdateCompanyTermsValidatorData } from '@/validators/UpdateCompanyTermsValidator'
import { animations } from '@/styles/animations'
import { UpdateNfeDataValidator, UpdateNfeDataValidatorData } from '@/validators/UpdateNfeDataValidator'
import { createOrUpdateNfeData, getNfeData, ICreateOrUpdateNfeData } from '@/http/routes/nfeData.routes'
import FileInput from '../FileInput'
import { INfeData } from '@/interfaces/INfeData'

interface UserSettingsContentProps {}

const UserSettingsContent: React.FC<UserSettingsContentProps> = () => {
  const { company, setCompany } = useCompany();
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);
  const [emailAlreadySent, setEmailAlreadySent] = useState(false);

  const updateNfeDataResetObject = {lastNNF: '', CSC: '', idCSC: '', IE: '', IM: '', certificatePassword: ''} as UpdateNfeDataValidatorData
  const updateCompanyResetObject = {name: '', email: ''} as UpdateCompanyValidatorData
  const addressResetObject = {city: '', country: '', neighborhood: '', state: '', street: '', streetNumber: '', zipCode: ''} as CreateCompanyAddressValidatorData
  const companyConfigResetObject = {hasCost: false, textMessage: ''} as UpdateCompanyConfigValidatorData
  const companyTermsResetObject = {companyTerms: ''} as UpdateCompanyTermsValidatorData 

  const [updateNfeDataFormData, setUpdateNfeDataFormData] = useState<UpdateNfeDataValidatorData>(updateNfeDataResetObject)
  const [updateNfeDataFormErrors, setUpdateNfeDataFormErrors] = useState<{ [key in keyof UpdateNfeDataValidatorData]?: string }>({})

  const [updateCompanyFormData, setUpdateCompanyFormData] = useState<UpdateCompanyValidatorData>(updateCompanyResetObject)
  const [updateCompanyFormErrors, setUpdateCompanyFormErrors] = useState<{ [key in keyof UpdateCompanyValidatorData]?: string }>({})

  const [updateCompanyAddressFormData, setUpdateCompanyAddressFormData] = useState<CreateCompanyAddressValidatorData>(addressResetObject)
  const [updateCompanyAddressFormErrors, setUpdateCompanyAddressFormErrors] = useState<{ [key in keyof CreateCompanyAddressValidatorData]?: string }>({})

  const [updateCompanyConfigFormData, setUpdateCompanyConfigFormData] = useState<UpdateCompanyConfigValidatorData>(companyConfigResetObject)
  const [updateCompanyConfigFormErrors, setUpdateCompanyConfigFormErrors] = useState<{ [key in keyof UpdateCompanyConfigValidatorData]?: string }>({})

  const [updateCompanyTermsFormData, setUpdateCompanyTermsFormData] = useState<UpdateCompanyTermsValidatorData>(companyTermsResetObject)
  const [updateCompanyTermsFormErrors, setUpdateCompanyTermsFormErrors] = useState<{ [key in keyof UpdateCompanyTermsValidatorData]?: string }>({})

  const [companyData, setCompanyData] = useState<ICompany>();

  const loadCompanyData = async () => {
    setIsLoaded(false)
    if (company?.id) {
      getCompany(company.id).then((response) => {setCompanyData(response.company); setAllCompanyDataDependency(response.company)}).catch(() => {})
      if (!!company.withNfe) {
        getNfeData().then((response) => {setAllNfeDataDependency(response)}).catch(() => {})
      }
    }
    setIsLoaded(true)
  };

  const setAllCompanyDataDependency = (company: ICompany | undefined) => {
    if (company) {
      setUpdateCompanyFormData({
        name: company.name,
        email: company.email
      })
      setUpdateCompanyConfigFormData({
        hasCost: company.hasCost,
        textMessage: company.textMessage
      })
    }
    if (company?.companyTerms) {
      setUpdateCompanyTermsFormData({
        companyTerms: company.companyTerms
      })
    }
    if (company?.address) {
      setUpdateCompanyAddressFormData(company.address)
    }
  }

  const setAllNfeDataDependency = (nfeData: INfeData | undefined) => {
    if (nfeData) {
      setUpdateNfeDataFormData({
        ...updateNfeDataResetObject,
        IE: nfeData.IE,
        IM: nfeData.IM,
        lastNNF: nfeData.lastNNF
      })
    }
  }
  
  useEffect(() => {
    loadCompanyData()
  }, []);

  const handleCepChange = (() => {
    let isFetching = false;
  
    return async (value: string) => {
      const sanitizedValue = value.replace(/\D/g, '');
      handleCompanyAddressFormDataChange('zipCode')(sanitizedValue);
  
      if (sanitizedValue.length === 8 && !isFetching) {
        isFetching = true;
  
        fetchAddressByCep(sanitizedValue)
          .then((address) => {
            setUpdateCompanyAddressFormData((prevData) => ({
              ...prevData,
              street: address.logradouro,
              neighborhood: address.bairro,
              city: address.localidade,
              state: address.uf,
            }));
          })
          .catch((error) => {
            toast.error(error.message);
          })
          .finally(() => {
            isFetching = false;
          });
      }
    };
  })();

  const handleUpdateNfeDataFormDataChange = (field: keyof UpdateNfeDataValidatorData) => (value: string | File | undefined) => {
    setUpdateNfeDataFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateNfeDataFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateNfeDataSubmit = async () => {
    try {
      UpdateNfeDataValidator.parse(updateNfeDataFormData)

      const entity: ICreateOrUpdateNfeData = {
        file: updateNfeDataFormData.file,
        certificatePassword: updateNfeDataFormData.certificatePassword,
        idCSC: updateNfeDataFormData.idCSC,
        CSC: updateNfeDataFormData.CSC,
        IE: updateNfeDataFormData.IE,
        IM: updateNfeDataFormData.IM,
        lastNNF: updateNfeDataFormData.lastNNF,
      }

      await createOrUpdateNfeData(entity)

      toast.success(translate(locale, TranslationKeysEnum.SUCCESS_DATA_UPDATED))

    } catch (error) {
      handleZodErrors<UpdateNfeDataValidatorData>(locale, error, setUpdateNfeDataFormErrors)
    }
  }

  const handleUpdateCompanyFormDataChange = (field: keyof UpdateCompanyValidatorData) => (value: string) => {
    setUpdateCompanyFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanySubmit = async () => {
    try {
      UpdateCompanyValidator.parse(updateCompanyFormData)

      const entity: IUpdateCompany = {
        name: updateCompanyFormData?.name !== companyData?.name ? updateCompanyFormData?.name : undefined,
        email: updateCompanyFormData?.email !== companyData?.email ? updateCompanyFormData?.email : undefined,
      }

      await updateCompany(entity)

      setCompany({...company, name: updateCompanyFormData?.name || '', email: updateCompanyFormData?.email || ''} as ICompany & {accessTokenActivatedAt: Date, payType: AccountPayTypeEnum, withNfe: boolean})

      toast.success(translate(locale, TranslationKeysEnum.COMPANY_UPDATE_SUCCESS))

    } catch (error) {
      handleZodErrors<UpdateCompanyValidatorData>(locale, error, setUpdateCompanyFormErrors)
    }
  }

  const handleChangePasswordEmailRequestSubmit = async () => {
    try {
      setEmailAlreadySent(true)
      await changePasswordSendEmailRequest()
      setEmailAlreadySent(false)

      toast.success(translate(locale, TranslationKeysEnum.CHECK_YOUR_EMAIL))

    } catch (error) {}
  }

  const handleCompanyAddressFormDataChange = (field: keyof CreateCompanyAddressValidatorData) => (value: string) => {
    setUpdateCompanyAddressFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyAddressFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanyAddressSubmit = async () => {
    try {
      CreateCompanyAddressValidator.parse({...updateCompanyAddressFormData, country: 'Brasil'})

      if (companyData && updateCompanyAddressFormData) {
        const entity: IUpdateCompanyAddress = {
          country: 'Brasil',
          city: updateCompanyAddressFormData.city !== companyData.address?.city ? updateCompanyAddressFormData.city : undefined,
          state: updateCompanyAddressFormData.state !== companyData.address?.state ? updateCompanyAddressFormData.state : undefined,
          neighborhood: updateCompanyAddressFormData.neighborhood !== companyData.address?.neighborhood ? updateCompanyAddressFormData.neighborhood : undefined,
          street: updateCompanyAddressFormData.street !== companyData.address?.street ? updateCompanyAddressFormData.street : undefined,
          streetNumber: updateCompanyAddressFormData.streetNumber !== companyData.address?.streetNumber ? updateCompanyAddressFormData.streetNumber : undefined,
          zipCode: updateCompanyAddressFormData.zipCode !== companyData.address?.zipCode ? updateCompanyAddressFormData.zipCode : undefined,
        }

        if (!!companyData.address) {
          await updateCompanyAddress(entity)
        } else {
          await createCompanyAddress(entity)
        }

        toast.success(translate(locale, TranslationKeysEnum.ADDRESS_UPDATE_SUCCESS))
      }

    } catch (error) {
      handleZodErrors<CreateCompanyAddressValidatorData>(locale, error, setUpdateCompanyAddressFormErrors)
    }
  }

  const handleCompanyConfigFormDataChange = (field: keyof UpdateCompanyConfigValidatorData) => (value: string | boolean) => {
    setUpdateCompanyConfigFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyConfigFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanyConfigSubmit = async () => {
    try {
      UpdateCompanyConfigValidator.parse(updateCompanyConfigFormData)

      if (companyData && updateCompanyAddressFormData) {
        const entity: IUpdateCompanyHasCost & IUpdateCompanyTextMessage = {
          hasCost: (updateCompanyConfigFormData.hasCost !== companyData.hasCost) ? updateCompanyConfigFormData.hasCost : undefined,
          textMessage: updateCompanyConfigFormData.textMessage !== companyData.textMessage ? updateCompanyConfigFormData.textMessage : undefined,
        }

        if (entity?.hasCost !== undefined) {
          await updateCompanyHasCost({ hasCost: entity.hasCost})
        }

        if (entity.textMessage !== undefined) {
          await updateCompanyTextMessage({ textMessage: entity.textMessage})
        }

        toast.success(translate(locale, TranslationKeysEnum.SYSTEM_CONFIGURATION_UPDATED_SUCCESS))
      }

    } catch (error) {
      handleZodErrors<UpdateCompanyConfigValidatorData>(locale, error, setUpdateCompanyConfigFormErrors)
    }
  }

  const handleCompanyTermsFormDataChange = (field: keyof UpdateCompanyTermsValidatorData) => (value: string) => {
    setUpdateCompanyTermsFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyTermsFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanyTermsSubmit = async () => {
    try {
      UpdateCompanyTermsValidator.parse(updateCompanyTermsFormData)

      if (companyData && updateCompanyAddressFormData) {
        const entity: IUpdateCompanyTerms = {
          companyTerms: updateCompanyTermsFormData.companyTerms !== companyData.companyTerms ? updateCompanyTermsFormData.companyTerms : undefined,
        }
        
        await updateCompanyTerms(entity)

        toast.success(translate(locale, TranslationKeysEnum.RESPONSIBILITY_TERM_UPDATED_SUCCESS))
      }

    } catch (error) {
      handleZodErrors<UpdateCompanyTermsValidatorData>(locale, error, setUpdateCompanyTermsFormErrors)
    }
  }


  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {

    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.SETTINGS_PANEL)}</DashboardTitle>
          {!!company?.withNfe && 
          <Content>
            <ContentTitle>{translate(locale, TranslationKeysEnum.NFE_DATA)}</ContentTitle>
            <InputField  
              label={translate(locale, TranslationKeysEnum.LAST_NNF)}
              allowNumbersOnly
              value={updateNfeDataFormData?.lastNNF || ''}
              onChange={handleUpdateNfeDataFormDataChange('lastNNF')}
              error={updateNfeDataFormErrors.lastNNF}
            />
            <InputField  
              label={translate(locale, TranslationKeysEnum.NFE_ID_CSC)}
              allowNumbersOnly
              value={updateNfeDataFormData?.idCSC || ''}
              onChange={handleUpdateNfeDataFormDataChange('idCSC')}
              error={updateNfeDataFormErrors.idCSC}
            />
            <InputField  
              label={translate(locale, TranslationKeysEnum.NFE_CSC)}
              value={updateNfeDataFormData?.CSC || ''}
              onChange={handleUpdateNfeDataFormDataChange('CSC')}
              error={updateNfeDataFormErrors.CSC}
            />
            <InputField  
              label={translate(locale, TranslationKeysEnum.NFE_IE)}
              allowNumbersOnly
              value={updateNfeDataFormData?.IE || ''}
              onChange={handleUpdateNfeDataFormDataChange('IE')}
              error={updateNfeDataFormErrors.IE}
            />
            <InputField  
              label={translate(locale, TranslationKeysEnum.NFE_IM)}
              allowNumbersOnly
              value={updateNfeDataFormData?.IM || ''}
              onChange={handleUpdateNfeDataFormDataChange('IM')}
              error={updateNfeDataFormErrors.IM}
            />
            <FileInput
              label={translate(locale, TranslationKeysEnum.NFE_CERTIFICATE_FILE)}
              placeholder={translate(locale, TranslationKeysEnum.NFE_SELECT_CERTIFICATE_FILE)}
              value={updateNfeDataFormData?.file?.name || ""}
              onChange={(file) => handleUpdateNfeDataFormDataChange("file")(file)}
              error={updateNfeDataFormErrors.file}
            />
            <InputField  
              label={translate(locale, TranslationKeysEnum.NFE_CERTIFICATE_PASSWORD)}
              type='password'
              value={updateNfeDataFormData?.certificatePassword || ''}
              onChange={handleUpdateNfeDataFormDataChange('certificatePassword')}
              error={updateNfeDataFormErrors.certificatePassword}
            />
            <CustomButton
              text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
              size="max"
              variant="primary"
              onClick={handleUpdateNfeDataSubmit}
            />
          </Content>
        }
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.COMPANY)}</ContentTitle>
          <InputField  
            label={translate(locale, TranslationKeysEnum.COMPANY_NAME_LABEL)}
            type='text'
            value={updateCompanyFormData?.name || ''}
            onChange={handleUpdateCompanyFormDataChange('name')}
            error={updateCompanyFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.EMAIL)}
            type='email'
            value={updateCompanyFormData?.email || ''}
            onChange={handleUpdateCompanyFormDataChange('email')}
            error={updateCompanyFormErrors.email}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
            size="max"
            variant="primary"
            onClick={handleUpdateCompanySubmit}
          />
        </Content>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.COMPANY_ADDRESS)}</ContentTitle>
          <GridContentWrapper columnQuantity={2}>
            <InputField
              disabled
              disableCopyPaste
              label={translate(locale, TranslationKeysEnum.COUNTRY)}
              type='text'
              value={'Brasil'}
              onChange={() => {}}
              error={updateCompanyAddressFormErrors.country}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.ZIP_CODE)}
              type='text'
              allowNumbersOnly
              maxLength={8}
              placeholder={returnMask.CEP}
              mask={returnMask.CEP}
              value={updateCompanyAddressFormData?.zipCode || ''}
              onChange={handleCepChange}
              error={updateCompanyAddressFormErrors.zipCode}
            />
            <SelectFieldEnum 
              label={translate(locale, TranslationKeysEnum.STATE)}
              enumObject={BrazilStatesEnum}
              searchActivated
              value={updateCompanyAddressFormData?.state || ''}
              onChange={handleCompanyAddressFormDataChange('state')}
              error={updateCompanyAddressFormErrors.state}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.CITY)}
              type='text'
              value={updateCompanyAddressFormData?.city || ''}
              onChange={handleCompanyAddressFormDataChange('city')}
              error={updateCompanyAddressFormErrors.city}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.NEIGHBORHOOD)}
              type='text'
              value={updateCompanyAddressFormData?.neighborhood || ''}
              onChange={handleCompanyAddressFormDataChange('neighborhood')}
              error={updateCompanyAddressFormErrors.neighborhood}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.STREET)}
              type='text'
              value={updateCompanyAddressFormData?.street || ''}
              onChange={handleCompanyAddressFormDataChange('street')}
              error={updateCompanyAddressFormErrors.street}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.STREET_NUMBER)}
              type='text'
              value={updateCompanyAddressFormData?.streetNumber || ''}
              onChange={handleCompanyAddressFormDataChange('streetNumber')}
              error={updateCompanyAddressFormErrors.streetNumber}
            />
          </GridContentWrapper>
          <CustomButton
            text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
            size="max"
            variant="primary"
            onClick={() => handleUpdateCompanyAddressSubmit()}
          />
        </Content>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.SECURITY_SETTINGS)}</ContentTitle>
          <CustomButton
            text={translate(locale, TranslationKeysEnum.REQUEST_PASSWORD_CHANGE)}
            disabled={emailAlreadySent}
            size="max"
            variant="primary"
            onClick={handleChangePasswordEmailRequestSubmit}
          />
        </Content>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.SYSTEM_CONFIGURATION)}</ContentTitle>
          <InputField
            label={translate(locale, TranslationKeysEnum.WHATSAPP_INTRO_TEXT)}
            isTextArea
            maxLength={500}
            value={updateCompanyConfigFormData.textMessage}
            onChange={handleCompanyConfigFormDataChange('textMessage')}
            error={updateCompanyConfigFormErrors.textMessage}
          />
          <Separator size='equal' margin='xl'/>
          <CheckboxWithLabel
            align='start'
            marginTop='none'
            label={translate(locale, TranslationKeysEnum.SHOW_COST)}
            checked={updateCompanyConfigFormData.hasCost}
            onChange={handleCompanyConfigFormDataChange('hasCost')}
            error={updateCompanyConfigFormErrors.hasCost}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
            size="max"
            variant="primary"
            onClick={() => handleUpdateCompanyConfigSubmit()}
          />
        </Content>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.RESPONSIBILITY_TERM_CONFIGURATION)}</ContentTitle>
          <InputField
            label={translate(locale, TranslationKeysEnum.TERM_TEXT)}
            isTextArea
            value={updateCompanyTermsFormData.companyTerms || ''}
            onChange={handleCompanyTermsFormDataChange('companyTerms')}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
            size="max"
            variant="primary"
            onClick={() => handleUpdateCompanyTermsSubmit()}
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
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,

  '@media (max-width: 768px)': {
    maxWidth: '100%',
    minWidth: '100%',
  },
})

export default UserSettingsContent


