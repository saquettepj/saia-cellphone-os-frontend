import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { useLocale } from '../Contexts/LocaleContext'
import ButtonCards from '../ButtonCards'
import { UpdateOrderValidatorData } from '@/validators/UpdateOrderValidator'
import { getCompany } from '@/http/routes/company.routes'
import { useCompany } from '../Contexts/CompanyContext'
import CustomTable from '../CustomTable'
import { UpdateClientValidator, UpdateClientValidatorData } from '@/validators/UpdateClientValidator'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { IClient } from '@/interfaces/IClient'
import { IUpdateClient, updateClient } from '@/http/routes/client.routes'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import CustomButton from '../CustomButton'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import GridContentWrapper from '../GridContentWrapper'
import CheckboxWithLabel from '../CheckboxWithLabel'
import { UpdateClientAddressValidator, UpdateClientAddressValidatorData } from '@/validators/UpdateClientAddressValidator'
import SelectFieldEnum from '../SelectFieldEnum'
import { BrazilStatesEnum, CountryEnum } from '@/i18n/enums/DataKeyEnum'
import { fetchAddressByCep } from '@/http/routes/external.routes'
import { error } from 'console'
import { createClientAddress, IUpdateClientAddress, updateClientAddress } from '@/http/routes/address.routes'

interface AttendantDashboardContentProps {}

const AttendantDashboardContent: React.FC<AttendantDashboardContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale()
  const [isLoaded, setIsLoaded] = useState(false);

  const [showClientsTable, setShowClientsTable] = useState<boolean>(true)
  const [showOrdersTable, setShowOrdersTable] = useState<boolean>(false)
  const [showSuppliersTable, setShowSuppliersTable] = useState<boolean>(false)
  const [showProductsTable, setShowProductsTable] = useState<boolean>(false)
  const [showEmployeesTable, setShowEmployeesTable] = useState<boolean>(false)

  const [companyData, setCompanyData] = useState<ICompany>();


  const [updateClientFormData, setUpdateClientFormData] = useState<UpdateClientValidatorData>()
  const [updateClientFormErrors, setUpdateClientFormErrors] = useState<{ [key in keyof UpdateClientValidatorData]?: string }>({})
  const [withClientAddress, setWithClientAddress] = useState<boolean>(false)
  const [updateClientAddressFormData, setUpdateClientAddressFormData] = useState<UpdateClientAddressValidatorData>()
  const [updateClientAddressFormErrors, setUpdateClientAddressFormErrors] = useState<{ [key in keyof UpdateClientAddressValidatorData]?: string }>({})

  const [updateOrderFormData, setUpdateOrderFormData] = useState<UpdateOrderValidatorData>()
  const [updateOrderFormErrors, setUpdateOrderFormErrors] = useState<{ [key in keyof UpdateOrderValidatorData]?: string }>({})

  const loadCompanyData = async () => {
    setIsLoaded(false)
    if (company?.id) {
      getCompany(company.id).then((response) => setCompanyData(response.company)).catch(() => {})
    }
    setIsLoaded(true)
  };

  useEffect(() => {
    loadCompanyData()
  }, []);

  const handleToggleClientsTable = () => setShowClientsTable((prev) => !prev);
  const handleToggleOrdersTable = () => setShowOrdersTable((prev) => !prev);
  const handleToggleSuppliersTable = () => setShowSuppliersTable((prev) => !prev);
  const handleToggleProductsTable = () => setShowProductsTable((prev) => !prev);
  const handleToggleEmployeesTable = () => setShowEmployeesTable((prev) => !prev);

  const buttonCardsData = [
    {
      title: translate(locale, TranslationKeysEnum.CLIENTS),
      icon: '/images/infoIconBluePerson.png',
      onClick: handleToggleClientsTable,
      isActiveByDefault: showClientsTable
    },
    {
      title: translate(locale, TranslationKeysEnum.ORDERS),
      icon: '/images/reportIcon.png',
      onClick: handleToggleOrdersTable,
    },
    {
      title: translate(locale, TranslationKeysEnum.SUPPLIERS),
      icon: '/images/infoIconGreenPerson.png',
      onClick: handleToggleSuppliersTable,
    },
    {
      title: translate(locale, TranslationKeysEnum.PRODUCTS),
      icon: '/images/infoIconBox.png',
      onClick: handleToggleProductsTable,
    },
    {
      title: translate(locale, TranslationKeysEnum.EMPLOYEES),
      icon: '/images/infoIconPerson.png',
      onClick: handleToggleEmployeesTable,
    },
  ]

  // ################################ CLIENTS ################################

  const clientsTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_PHONE),
  ];

  const clientsColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CPF',
    row4: 'email',
    row5: 'phone',
  }

  const clientsTableData = generateTableData(locale, companyData?.clients, clientsColumnMapping)

  const handleClientFormDataChange = (field: keyof UpdateClientValidatorData) => (value: string) => {
    setUpdateClientFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateClientFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleClientAddressFormDataChange = (field: keyof UpdateClientAddressValidatorData) => (value: string) => {
    setUpdateClientAddressFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateClientAddressFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCepChange = (() => {
    let isFetching = false;
  
    return async (value: string) => {
      const sanitizedValue = value.replace(/\D/g, '');
      handleClientAddressFormDataChange('zipCode')(sanitizedValue);
  
      if (sanitizedValue.length === 8 && !isFetching) {
        isFetching = true;
  
        fetchAddressByCep(sanitizedValue)
          .then((address) => {
            setUpdateClientAddressFormData((prevData) => ({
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

  const handleUpdateClientSubmit = async (originalClientDataObject: Partial<IClient>, closeModal: () => void) => {
    try {
      UpdateClientValidator.parse(updateClientFormData)
      if (withClientAddress) {
        UpdateClientAddressValidator.parse(updateClientAddressFormData)
      }

      if (originalClientDataObject?.id && updateClientFormData) {
        const entity: IUpdateClient = {
          name: updateClientFormData.name !== originalClientDataObject.name ? updateClientFormData.name : undefined,
          CPF: updateClientFormData.CPF !== originalClientDataObject.CPF ? updateClientFormData.CPF : undefined,
          email: updateClientFormData.email !== originalClientDataObject.email ? updateClientFormData.email : undefined,
          phone: updateClientFormData.phone !== originalClientDataObject.phone ? updateClientFormData.phone : undefined,
        }

        await updateClient(originalClientDataObject?.id, entity)

        if (!withClientAddress) {
          toast.success(translate(locale, TranslationKeysEnum.CLIENT_UPDATE_SUCCESS))
        }
      }

      if (!withClientAddress) {
        loadCompanyData()
        setUpdateClientFormData(undefined);
        setUpdateClientAddressFormData(undefined);
        closeModal();
      }

    } catch (error) {
      handleZodErrors<UpdateClientValidatorData>(locale, error, setUpdateClientFormErrors)
      handleZodErrors<UpdateClientAddressValidatorData>(locale, error, setUpdateClientAddressFormErrors)
    }

    if (withClientAddress) {
      try {
        UpdateClientAddressValidator.parse(updateClientAddressFormData)

        if (originalClientDataObject?.id && updateClientAddressFormData) {
          const entity: IUpdateClientAddress = {
            country: 'Brasil',
            city: updateClientAddressFormData.city !== originalClientDataObject.address?.city ? updateClientAddressFormData.city : undefined,
            state: updateClientAddressFormData.state !== originalClientDataObject.address?.state ? updateClientAddressFormData.state : undefined,
            neighborhood: updateClientAddressFormData.neighborhood !== originalClientDataObject.address?.neighborhood ? updateClientAddressFormData.neighborhood : undefined,
            street: updateClientAddressFormData.street !== originalClientDataObject.address?.street ? updateClientAddressFormData.street : undefined,
            streetNumber: updateClientAddressFormData.streetNumber !== originalClientDataObject.address?.streetNumber ? updateClientAddressFormData.streetNumber : undefined,
            zipCode: updateClientAddressFormData.zipCode !== originalClientDataObject.address?.zipCode ? updateClientAddressFormData.zipCode : undefined,
            clientId: originalClientDataObject?.id,
          }
  
          const selectedClientWithAllData = (companyData?.clients || []).find((client) => client.id === originalClientDataObject.id);
  
          if (selectedClientWithAllData?.address) {
            await updateClientAddress(entity)
          } else {
            await createClientAddress(entity)
          }

          toast.success(translate(locale, TranslationKeysEnum.CLIENT_AND_ADDRESS_UPDATE_SUCCESS))
        }

        loadCompanyData()
        setUpdateClientFormData(undefined);
        setUpdateClientAddressFormData(undefined);
        closeModal();
        
      } catch (error) {
        handleZodErrors<UpdateClientAddressValidatorData>(locale, error, setUpdateClientAddressFormErrors)
      }
    }
  }

  const returnClientEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalClientDataObject: Partial<IClient> = revertSingleRow(locale, data, clientsColumnMapping);

    if (!updateClientFormData) {
      setUpdateClientFormData({
        name: originalClientDataObject.name,
        CPF: originalClientDataObject.CPF,
        email: originalClientDataObject.email,
        phone: originalClientDataObject.phone
      });
    }

    const selectedClientWithAllData = (companyData?.clients || []).find((client) => client.id === originalClientDataObject.id);

    if (!updateClientAddressFormData && selectedClientWithAllData?.address) {
      setUpdateClientAddressFormData({
      country: translate(locale, CountryEnum.BRA),
      zipCode: selectedClientWithAllData.address?.zipCode || '',
      city: selectedClientWithAllData.address?.city || '',
      state: selectedClientWithAllData.address?.state || '',
      neighborhood: selectedClientWithAllData.address?.neighborhood || '',
      street: selectedClientWithAllData.address?.street || '',
      streetNumber: selectedClientWithAllData.address?.streetNumber || '',
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.CLIENT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {
          setUpdateClientFormData(undefined); 
          setUpdateClientFormErrors({});
          setUpdateClientAddressFormData(undefined);
          setUpdateClientAddressFormErrors({});
        }}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            type='text'
            value={updateClientFormData?.name || ''}
            onChange={handleClientFormDataChange('name')}
            error={updateClientFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF)}
            placeholder="000.000.000-00"
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={updateClientFormData?.CPF || ''}
            onChange={handleClientFormDataChange('CPF')}
            error={updateClientFormErrors.CPF}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL)}
            type='text'
            value={updateClientFormData?.email || ''}
            onChange={handleClientFormDataChange('email')}
            error={updateClientFormErrors.email}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_PHONE)}
            type='text'
            disabled
            disableCopyPaste
            value={updateClientFormData?.phone || ''}
            onChange={() => {}}
          />
        </GridContentWrapper>
        <CheckboxWithLabel
          label={translate(locale, TranslationKeysEnum.CHANGE_ADDRESS)}
          checked={withClientAddress}
          onChange={() => {setWithClientAddress(!withClientAddress); setUpdateClientAddressFormErrors({});}}
          marginTop='xxl'
        />
        {withClientAddress && (
          <GridContentWrapper columnQuantity={2}>
            <InputField
              disabled
              disableCopyPaste
              label={translate(locale, TranslationKeysEnum.COUNTRY)}
              type='text'
              value={translate(locale, CountryEnum.BRA)}
              onChange={() => {}}
              error={updateClientAddressFormErrors.country}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.ZIP_CODE)}
              type='text'
              allowNumbersOnly
              maxLength={8}
              value={updateClientAddressFormData?.zipCode || ''}
              onChange={handleCepChange}
              error={updateClientAddressFormErrors.zipCode}
            />
            <SelectFieldEnum 
              label={translate(locale, TranslationKeysEnum.STATE)}
              enumObject={BrazilStatesEnum}
              searchActivated
              value={updateClientAddressFormData?.state || ''}
              onChange={handleClientAddressFormDataChange('state')}
              error={updateClientAddressFormErrors.state}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.CITY)}
              type='text'
              value={updateClientAddressFormData?.city || ''}
              onChange={handleClientAddressFormDataChange('city')}
              error={updateClientAddressFormErrors.city}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.NEIGHBORHOOD)}
              type='text'
              value={updateClientAddressFormData?.neighborhood || ''}
              onChange={handleClientAddressFormDataChange('neighborhood')}
              error={updateClientAddressFormErrors.neighborhood}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.STREET)}
              type='text'
              value={updateClientAddressFormData?.street || ''}
              onChange={handleClientAddressFormDataChange('street')}
              error={updateClientAddressFormErrors.street}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.STREET_NUMBER)}
              type='text'
              value={updateClientAddressFormData?.streetNumber || ''}
              onChange={handleClientAddressFormDataChange('streetNumber')}
              error={updateClientAddressFormErrors.streetNumber}
            />
          </GridContentWrapper>
        )}
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateClientSubmit(originalClientDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.ATTENDANT_PANEL)}</DashboardTitle>
        <ButtonCards cards={buttonCardsData}/>
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_CLIENTS)} 
          columns={clientsTableColumns} 
          data={clientsTableData}
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
          collapseItemsQuantity={2}
          editModalContent={returnClientEditContentModal}
          showTable={showClientsTable}
        />
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',
})

export default AttendantDashboardContent


