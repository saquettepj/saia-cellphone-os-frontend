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
import { createClient, deleteClient, ICreateClientWithAddress, IUpdateClient, updateClient } from '@/http/routes/client.routes'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import CustomButton from '../CustomButton'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import GridContentWrapper from '../GridContentWrapper'
import CheckboxWithLabel from '../CheckboxWithLabel'
import { UpdateClientAddressValidator, UpdateClientAddressValidatorData } from '@/validators/UpdateClientAddressValidator'
import SelectFieldEnum from '../SelectFieldEnum'
import { BrazilStatesEnum, CountryEnum, RoleEnum } from '@/i18n/enums/DataKeyEnum'
import { fetchAddressByCep } from '@/http/routes/external.routes'
import { createClientAddress, IUpdateClientAddress, updateClientAddress } from '@/http/routes/address.routes'
import { CreateClientValidator, CreateClientValidatorData } from '@/validators/CreateClientValidator'
import { CreateClientAddressValidator, CreateClientAddressValidatorData } from '@/validators/CreateClientAddressValidator'
import { CreateEmployeeValidator, CreateEmployeeValidatorData } from '@/validators/CreateEmployeeValidator'
import { UpdateEmployeeValidator, UpdateEmployeeValidatorData } from '@/validators/UpdateEmployeeValidator'
import { createEmployee, deleteEmployee, ICreateEmployee, IUpdateEmployee, updateEmployee } from '@/http/routes/employee.routes'
import { IEmployee } from '@/interfaces/IEmployee'
import { useTableVisibility } from '../Contexts/AttendantTableVisibilityContext'
import { CreateSupplierValidator, CreateSupplierValidatorData } from '@/validators/CreateSupplierValidator'
import { UpdateSupplierValidator, UpdateSupplierValidatorData } from '@/validators/UpdateSupplierValidator'
import { createSupplier, deleteSupplier, ICreateSupplier, IUpdateSupplier, updateSupplier } from '@/http/routes/supplier.routes'
import { ISupplier } from '@/interfaces/ISupplier'

interface AttendantDashboardContentProps {}

const AttendantDashboardContent: React.FC<AttendantDashboardContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale()
  const { tableVisibility, toggleTable } = useTableVisibility();
  const [isLoaded, setIsLoaded] = useState(false);

  const createClientResetObject = {name: '', CPF: '', email: ''} as CreateClientValidatorData
  const createSupplierResetObject = {name: '', CNPJ: '', email: '', phone: '', CEP: ''} as CreateSupplierValidatorData
  const createEmployeeResetObject = {name: '', CPF: '', role: RoleEnum.ATTENDANT, phone: ''} as CreateEmployeeValidatorData 
  const addressResetObject = {city: '', country: '', neighborhood: '', state: '', street: '', streetNumber: '', zipCode: ''} as CreateClientAddressValidatorData

  const [companyData, setCompanyData] = useState<ICompany>();

  const [updateClientFormData, setUpdateClientFormData] = useState<UpdateClientValidatorData>()
  const [updateClientFormErrors, setUpdateClientFormErrors] = useState<{ [key in keyof UpdateClientValidatorData]?: string }>({})
  const [withClientAddress, setWithClientAddress] = useState<boolean>(false)
  
  const [createClientFormData, setCreateClientFormData] = useState<CreateClientValidatorData>(createClientResetObject)
  const [createClientFormErrors, setCreateClientFormErrors] = useState<{ [key in keyof CreateClientValidatorData]?: string }>({})
  const [updateClientAddressFormData, setUpdateClientAddressFormData] = useState<UpdateClientAddressValidatorData>(addressResetObject)
  const [updateClientAddressFormErrors, setUpdateClientAddressFormErrors] = useState<{ [key in keyof UpdateClientAddressValidatorData]?: string }>({})

  const [createSupplierFormData, setCreateSupplierFormData] = useState<CreateSupplierValidatorData>(createSupplierResetObject)
  const [createSupplierFormErrors, setCreateSupplierFormErrors] = useState<{ [key in keyof CreateSupplierValidatorData]?: string }>({})
  const [updateSupplierFormData, setUpdateSupplierFormData] = useState<UpdateSupplierValidatorData>()
  const [updateSupplierFormErrors, setUpdateSupplierFormErrors] = useState<{ [key in keyof UpdateSupplierValidatorData]?: string }>({})

  const [createEmployeeFormData, setCreateEmployeeFormData] = useState<CreateEmployeeValidatorData>(createEmployeeResetObject)
  const [createEmployeeFormErrors, setCreateEmployeeFormErrors] = useState<{ [key in keyof CreateEmployeeValidatorData]?: string }>({})
  const [updateEmployeeFormData, setUpdateEmployeeFormData] = useState<UpdateEmployeeValidatorData>()
  const [updateEmployeeFormErrors, setUpdateEmployeeFormErrors] = useState<{ [key in keyof UpdateEmployeeValidatorData]?: string }>({})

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

  const buttonCardsData = [
    {
      title: translate(locale, TranslationKeysEnum.CLIENTS),
      icon: '/images/infoIconBluePerson.png',
      onClick: () => toggleTable('clients'),
      isActive: tableVisibility.clients
    },
    {
      title: translate(locale, TranslationKeysEnum.ORDERS),
      icon: '/images/reportIcon.png',
      onClick: () =>  toggleTable('orders'),
      isActive: tableVisibility.orders
    },
    {
      title: translate(locale, TranslationKeysEnum.SUPPLIERS),
      icon: '/images/infoIconGreenPerson.png',
      onClick: () =>  toggleTable('suppliers'),
      isActive: tableVisibility.suppliers
    },
    {
      title: translate(locale, TranslationKeysEnum.PRODUCTS),
      icon: '/images/infoIconBox.png',
      onClick: () =>  toggleTable('products'),
      isActive: tableVisibility.products
    },
    {
      title: translate(locale, TranslationKeysEnum.EMPLOYEES),
      icon: '/images/infoIconPerson.png',
      onClick: () =>  toggleTable('employees'),
      isActive: tableVisibility.employees
    },
  ]

  // ################################ CLIENTS ################################

  const clientsTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
  ];

  const clientsColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CPF',
    row4: 'email',
    row5: 'phone',
  }

  const clientsTableData = generateTableData(locale, companyData?.clients, clientsColumnMapping)

  const handleCreateClientFormDataChange = (field: keyof CreateClientValidatorData) => (value: string) => {
    setCreateClientFormData((prevData) => ({ ...prevData, [field]: value }));
    setCreateClientFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCreateClientSubmit = async (closeModal: () => void) => {
    try {
      CreateClientValidator.parse(createClientFormData)

      if (withClientAddress) {
        CreateClientAddressValidator.parse({...updateClientAddressFormData, country: 'Brasil'})

        const entity: ICreateClientWithAddress = {
          name: createClientFormData?.name,
          CPF: createClientFormData?.CPF,
          email: createClientFormData?.email,
          phone: createClientFormData?.phone,
          address: {
            country: 'Brasil',
            city: updateClientAddressFormData?.city || '',
            state: updateClientAddressFormData?.state || '',
            neighborhood: updateClientAddressFormData?.neighborhood || '',
            street: updateClientAddressFormData?.street || '',
            streetNumber: updateClientAddressFormData?.streetNumber || '',
            zipCode: updateClientAddressFormData?.zipCode || '',
          }
        }
  
        await createClient(entity)
  
        toast.success(translate(locale, TranslationKeysEnum.CLIENT_CREATE_SUCCESS))
        loadCompanyData()
        setCreateClientFormData(createClientResetObject);
        setUpdateClientAddressFormData(addressResetObject)
        closeModal();
      }

      if (!withClientAddress) {
        const entity: ICreateClientWithAddress = {
          name: createClientFormData?.name,
          CPF: createClientFormData?.CPF,
          email: createClientFormData?.email,
          phone: createClientFormData?.phone,
        }
  
        await createClient(entity)
  
        toast.success(translate(locale, TranslationKeysEnum.CLIENT_CREATE_SUCCESS))
        
        loadCompanyData()
        setCreateClientFormData(createClientResetObject);
        closeModal();
      }

    } catch (err) {
      handleZodErrors<CreateClientValidatorData>(locale, err, setCreateClientFormErrors)
      handleZodErrors<UpdateClientAddressValidatorData>(locale, err, setUpdateClientAddressFormErrors)
    }
  }

  const returnCreateClientContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.CLIENT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateClientFormData(createClientResetObject); setCreateClientFormErrors({}); setWithClientAddress(!withClientAddress); setUpdateClientAddressFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            type='text'
            value={createClientFormData?.name || ''}
            onChange={handleCreateClientFormDataChange('name')}
            error={createClientFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF)}
            placeholder="000.000.000-00"
            mask='xxx.xxx.xxx-xx'
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={createClientFormData?.CPF || ''}
            onChange={handleCreateClientFormDataChange('CPF')}
            error={createClientFormErrors.CPF}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL)}
            type='text'
            value={createClientFormData?.email || ''}
            onChange={handleCreateClientFormDataChange('email')}
            error={createClientFormErrors.email}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            placeholder='(00) 00000-0000'
            mask='(xx) xxxxx-xxxx'
            allowNumbersOnly
            maxLength={11}
            value={createClientFormData?.phone || ''}
            onChange={handleCreateClientFormDataChange('phone')}
            error={createClientFormErrors.phone}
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
              value={'Brasil'}
              onChange={() => {}}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.ZIP_CODE)}
              type='text'
              allowNumbersOnly
              maxLength={8}
              placeholder='00000-000'
              mask='xxxxx-xxx'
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
          text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleCreateClientSubmit(closeModal)}
        />
      </FormContainer>
    );
  };

  const handleUpdateClientFormDataChange = (field: keyof UpdateClientValidatorData) => (value: string) => {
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
        setUpdateClientAddressFormData(addressResetObject);
        closeModal();
      }

    } catch (error) {
      handleZodErrors<UpdateClientValidatorData>(locale, error, setUpdateClientFormErrors)
      handleZodErrors<UpdateClientAddressValidatorData>(locale, error, setUpdateClientAddressFormErrors)
    }

    if (withClientAddress) {
      try {
        UpdateClientAddressValidator.parse({...updateClientAddressFormData, country: 'Brasil'})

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
        setUpdateClientAddressFormData(addressResetObject);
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

    if (!updateClientAddressFormData.zipCode && selectedClientWithAllData?.address) {
      setUpdateClientAddressFormData({
      country: 'Brasil',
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
          setUpdateClientAddressFormData(addressResetObject);
          setUpdateClientAddressFormErrors({});
        }}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            type='text'
            value={updateClientFormData?.name || ''}
            onChange={handleUpdateClientFormDataChange('name')}
            error={updateClientFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF)}
            placeholder="000.000.000-00"
            mask='xxx.xxx.xxx-xx'
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={updateClientFormData?.CPF || ''}
            onChange={handleUpdateClientFormDataChange('CPF')}
            error={updateClientFormErrors.CPF}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL)}
            type='text'
            value={updateClientFormData?.email || ''}
            onChange={handleUpdateClientFormDataChange('email')}
            error={updateClientFormErrors.email}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            placeholder='(00) 00000-0000'
            mask='(xx) xxxxx-xxxx'
            allowNumbersOnly
            maxLength={11}
            value={updateClientFormData?.phone || ''}
            onChange={handleUpdateClientFormDataChange('phone')}
            error={updateClientFormErrors.phone}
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
              value={'Brasil'}
              onChange={() => {}}
              error={updateClientAddressFormErrors.country}
            />
            <InputField
              label={translate(locale, TranslationKeysEnum.ZIP_CODE)}
              type='text'
              allowNumbersOnly
              maxLength={8}
              placeholder='00000-000'
              mask='xxxxx-xxx'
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

  const handleDeleteClientSubmit = async (originalDataObject: Partial<IClient>, closeModal: () => void) => {
    try {
      if (!!originalDataObject?.id) {

        await deleteClient(originalDataObject?.id)

        toast.success(translate(locale, TranslationKeysEnum.CLIENT_DELETE_SUCCESS))
      }

      loadCompanyData()
      closeModal();

    } catch (err) {}
  }

  const returnClientDeleteContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IClient> = revertSingleRow(locale, data, clientsColumnMapping);

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.CLIENT)}
        description={originalDataObject.name || ''}
        isModal
        hasContentFade
        closeModal={closeModal}
      >
        <CustomButton
          text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleDeleteClientSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  // ################################ SUPPLIER ################################

  const suppliersTableColumns = [
    translate(locale, TranslationKeysEnum.NAME),
    translate(locale, TranslationKeysEnum.ID),
    translate(locale, TranslationKeysEnum.CNPJ),
    translate(locale, TranslationKeysEnum.ZIP_CODE),
    translate(locale, TranslationKeysEnum.EMAIL_LABEL),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
  ];

  const suppliersColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CNPJ',
    row4: 'CEP',
    row5: 'email',
    row6: 'phone',
  }

  const suppliersTableData = generateTableData(locale, companyData?.suppliers, suppliersColumnMapping)

  const handleCreateSupplierFormDataChange = (field: keyof CreateSupplierValidatorData) => (value: string) => {
    setCreateSupplierFormData((prevData) => ({ ...prevData, [field]: value }));
    setCreateSupplierFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCreateSupplierSubmit = async (closeModal: () => void) => {
    try {
      CreateSupplierValidator.parse(createSupplierFormData)

      const entity: ICreateSupplier = {
        name: createSupplierFormData?.name,
        CNPJ: createSupplierFormData?.CNPJ,
        CEP: createSupplierFormData?.CEP,
        email: createSupplierFormData?.email,
        phone: createSupplierFormData?.phone,
      }

      await createSupplier(entity)

      toast.success(translate(locale, TranslationKeysEnum.SUPPLIER_CREATE_SUCCESS))
      
      loadCompanyData()
      setCreateSupplierFormData(createSupplierResetObject);
      closeModal();

    } catch (err) {
      handleZodErrors<CreateSupplierValidatorData>(locale, err, setCreateSupplierFormErrors)
    }
  }

  const returnCreateSupplierContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.SUPPLIER)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateSupplierFormData(createSupplierResetObject); setCreateSupplierFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.NAME)}
            type='text'
            value={createSupplierFormData?.name || ''}
            onChange={handleCreateSupplierFormDataChange('name')}
            error={createSupplierFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.CNPJ)}
            placeholder="00.000.000/0000-00"
            mask='xx.xxx.xxx/xxxx-xx'
            type='text'
            allowNumbersOnly
            maxLength={14}
            value={createSupplierFormData?.CNPJ || ''}
            onChange={handleCreateSupplierFormDataChange('CNPJ')}
            error={createSupplierFormErrors.CNPJ}
          />
          <InputField
            label={translate(locale, TranslationKeysEnum.ZIP_CODE)}
            type='text'
            placeholder='00000-000'
            mask='xxxxx-xxx'
            allowNumbersOnly
            maxLength={8}
            value={createSupplierFormData?.CEP || ''}
            onChange={handleCreateSupplierFormDataChange('CEP')}
            error={createSupplierFormErrors.CEP}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.EMAIL_LABEL)}
            type='email'
            value={createSupplierFormData?.email || ''}
            onChange={handleCreateSupplierFormDataChange('email')}
            error={createSupplierFormErrors.email}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            placeholder='(00) 00000-0000'
            mask='(xx) xxxxx-xxxx'
            allowNumbersOnly
            maxLength={11}
            value={createSupplierFormData?.phone || ''}
            onChange={handleCreateSupplierFormDataChange('phone')}
            error={createSupplierFormErrors.phone}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleCreateSupplierSubmit(closeModal)}
        />
      </FormContainer>
    );
  };

  const handleUpdateSupplierFormDataChange = (field: keyof UpdateSupplierValidatorData) => (value: string) => {
    setUpdateSupplierFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateSupplierFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateSupplierSubmit = async (originalDataObject: Partial<ISupplier>, closeModal: () => void) => {
    try {
      UpdateSupplierValidator.parse(updateSupplierFormData)

      if (originalDataObject?.id && updateSupplierFormData) {
        const entity: IUpdateSupplier = {
          name: updateSupplierFormData?.name !== originalDataObject.name ? updateSupplierFormData?.name : undefined,
          CNPJ: updateSupplierFormData?.CNPJ !== originalDataObject.CNPJ ? updateSupplierFormData?.CNPJ : undefined,
          CEP: updateSupplierFormData?.CEP !== originalDataObject.CEP ? updateSupplierFormData?.CEP : undefined,
          email: updateSupplierFormData?.email !== originalDataObject.email ? updateSupplierFormData?.email : undefined,
          phone: updateSupplierFormData?.phone !== originalDataObject.phone ? updateSupplierFormData?.phone : undefined,
        }

        await updateSupplier(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.SUPPLIER_UPDATE_SUCCESS))
      }

      loadCompanyData()
      setUpdateSupplierFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateSupplierValidatorData>(locale, err, setUpdateSupplierFormErrors)
    }
  }

  const returnSupplierEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<ISupplier> = revertSingleRow(locale, data, suppliersColumnMapping);

    if (!updateSupplierFormData) {
      setUpdateSupplierFormData({
        name: originalDataObject.name,
        CNPJ: originalDataObject.CNPJ,
        CEP: originalDataObject.CEP,
        email: originalDataObject.email,
        phone: originalDataObject.phone,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.SUPPLIER)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateSupplierFormData(undefined); setUpdateSupplierFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.NAME)}
            type='text'
            value={updateSupplierFormData?.name || ''}
            onChange={handleUpdateSupplierFormDataChange('name')}
            error={updateSupplierFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.CNPJ)}
            placeholder="00.000.000/0000-00"
            mask='xx.xxx.xxx/xxxx-xx'
            type='text'
            allowNumbersOnly
            maxLength={14}
            value={updateSupplierFormData?.CNPJ || ''}
            onChange={handleUpdateSupplierFormDataChange('CNPJ')}
            error={updateSupplierFormErrors.CNPJ}
          />
          <InputField
            label={translate(locale, TranslationKeysEnum.ZIP_CODE)}
            type='text'
            allowNumbersOnly
            maxLength={8}
            placeholder='00000-000'
            mask='xxxxx-xxx'
            value={updateSupplierFormData?.CEP || ''}
            onChange={handleUpdateSupplierFormDataChange('CEP')}
            error={updateSupplierFormErrors.CEP}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.EMAIL_LABEL)}
            type='email'
            value={updateSupplierFormData?.email || ''}
            onChange={handleUpdateSupplierFormDataChange('email')}
            error={updateSupplierFormErrors.email}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            placeholder='(00) 00000-0000'
            mask='(xx) xxxxx-xxxx'            
            allowNumbersOnly
            maxLength={11}
            value={updateSupplierFormData?.phone || ''}
            onChange={handleUpdateSupplierFormDataChange('phone')}
            error={updateSupplierFormErrors.phone}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateSupplierSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleDeleteSupplierSubmit = async (originalDataObject: Partial<ISupplier>, closeModal: () => void) => {
    try {
      if (!!originalDataObject?.id) {

        await deleteSupplier(originalDataObject?.id)

        toast.success(translate(locale, TranslationKeysEnum.SUPPLIER_DELETE_SUCCESS))
      }

      loadCompanyData()
      closeModal();

    } catch (err) {}
  }

  const returnSupplierDeleteContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<ISupplier> = revertSingleRow(locale, data, suppliersColumnMapping);

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.SUPPLIER)}
        description={originalDataObject.name || ''}
        isModal
        hasContentFade
        closeModal={closeModal}
      >
        <CustomButton
          text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleDeleteSupplierSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  // ################################ EMPLOYEE ################################

  const employeesTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
  ];

  const employeesColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CPF',
    row4: 'role',
    row5: 'phone',
  }

  const employeesTableData = generateTableData(locale, companyData?.employees, employeesColumnMapping)

  const handleCreateEmployeeFormDataChange = (field: keyof CreateEmployeeValidatorData) => (value: string) => {
    setCreateEmployeeFormData((prevData) => ({ ...prevData, [field]: value }));
    setCreateEmployeeFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCreateEmployeeSubmit = async (closeModal: () => void) => {
    try {
      CreateEmployeeValidator.parse(createEmployeeFormData)

      const entity: ICreateEmployee = {
        name: createEmployeeFormData?.name,
        CPF: createEmployeeFormData?.CPF,
        role: createEmployeeFormData?.role,
        phone: createEmployeeFormData?.phone,
      }

      await createEmployee(entity)

      toast.success(translate(locale, TranslationKeysEnum.EMPLOYEE_CREATE_SUCCESS))
      
      loadCompanyData()
      setCreateEmployeeFormData(createEmployeeResetObject);
      closeModal();

    } catch (err) {
      handleZodErrors<CreateEmployeeValidatorData>(locale, err, setCreateEmployeeFormErrors)
    }
  }

  const returnCreateEmployeeContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.EMPLOYEE)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateEmployeeFormData(createEmployeeResetObject); setCreateEmployeeFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
            type='text'
            value={createEmployeeFormData?.name || ''}
            onChange={handleCreateEmployeeFormDataChange('name')}
            error={createEmployeeFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF)}
            placeholder="000.000.000-00"
            mask='xxx.xxx.xxx-xx'
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={createEmployeeFormData?.CPF || ''}
            onChange={handleCreateEmployeeFormDataChange('CPF')}
            error={createEmployeeFormErrors.CPF}
          />
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE)}
            enumObject={RoleEnum}
            value={createEmployeeFormData?.role || ''}
            onChange={handleCreateEmployeeFormDataChange('role')}
            error={createEmployeeFormErrors.role}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            placeholder='(00) 00000-0000'
            mask='(xx) xxxxx-xxxx'            
            allowNumbersOnly
            maxLength={11}
            value={createEmployeeFormData?.phone || ''}
            onChange={handleCreateEmployeeFormDataChange('phone')}
            error={createEmployeeFormErrors.phone}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleCreateEmployeeSubmit(closeModal)}
        />
      </FormContainer>
    );
  };

  const handleUpdateEmployeeFormDataChange = (field: keyof UpdateEmployeeValidatorData) => (value: string) => {
    setUpdateEmployeeFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateEmployeeFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateEmployeeSubmit = async (originalDataObject: Partial<IEmployee>, closeModal: () => void) => {
    try {
      UpdateEmployeeValidator.parse(updateEmployeeFormData)

      if (originalDataObject?.id && updateEmployeeFormData) {
        const entity: IUpdateEmployee = {
          name: updateEmployeeFormData.name !== originalDataObject.name ? updateEmployeeFormData.name : undefined,
          CPF: updateEmployeeFormData.CPF !== originalDataObject.CPF ? updateEmployeeFormData.CPF : undefined,
          phone: updateEmployeeFormData.phone !== originalDataObject.phone ? updateEmployeeFormData.phone : undefined,
          role: updateEmployeeFormData.role !== originalDataObject.role ? updateEmployeeFormData.role : undefined,
        }

        await updateEmployee(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.EMPLOYEE_UPDATE_SUCCESS))
      }

      loadCompanyData()
      setUpdateEmployeeFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateEmployeeValidatorData>(locale, err, setUpdateEmployeeFormErrors)
    }
  }

  const returnEmployeeEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IEmployee> = revertSingleRow(locale, data, employeesColumnMapping);

    if (!updateEmployeeFormData) {
      setUpdateEmployeeFormData({
        name: originalDataObject.name,
        CPF: originalDataObject.CPF,
        role: originalDataObject.role,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.EMPLOYEE)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateEmployeeFormData(undefined); setUpdateEmployeeFormErrors({})}}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
            type='text'
            value={updateEmployeeFormData?.name || ''}
            onChange={handleUpdateEmployeeFormDataChange('name')}
            error={updateEmployeeFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF)}
            placeholder="000.000.000-00"
            mask='xxx.xxx.xxx-xx'
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={updateEmployeeFormData?.CPF || ''}
            onChange={handleUpdateEmployeeFormDataChange('CPF')}
            error={updateEmployeeFormErrors.CPF}
          />
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE)}
            enumObject={RoleEnum}
            value={updateEmployeeFormData?.role || ''}
            onChange={handleUpdateEmployeeFormDataChange('role')}
            error={updateEmployeeFormErrors.role}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            placeholder='(00) 00000-0000'
            mask='(xx) xxxxx-xxxx'            
            allowNumbersOnly
            maxLength={11}
            value={updateEmployeeFormData?.phone || ''}
            onChange={handleUpdateEmployeeFormDataChange('phone')}
            error={updateEmployeeFormErrors.phone}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateEmployeeSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleDeleteEmployeeSubmit = async (originalDataObject: Partial<IEmployee>, closeModal: () => void) => {
    try {
      if (!!originalDataObject?.id) {

        await deleteEmployee(originalDataObject?.id)

        toast.success(translate(locale, TranslationKeysEnum.EMPLOYEE_DELETE_SUCCESS))
      }

      loadCompanyData()
      closeModal();

    } catch (err) {}
  }

  const returnEmployeeDeleteContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IEmployee> = revertSingleRow(locale, data, employeesColumnMapping);

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.EMPLOYEE)}
        description={originalDataObject.name || ''}
        isModal
        hasContentFade
        closeModal={closeModal}
      >
        <CustomButton
          text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleDeleteEmployeeSubmit(originalDataObject, closeModal)}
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
          addRowContent={returnCreateClientContentModal}
          deleteModalContent={returnClientDeleteContentModal}
          showTable={tableVisibility.clients}
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_SUPPLIER)} 
          columns={suppliersTableColumns} 
          data={suppliersTableData}
          sortBy={translate(locale, TranslationKeysEnum.NAME)}
          hasTranslation
          collapseItemsQuantity={2}
          editModalContent={returnSupplierEditContentModal}
          addRowContent={returnCreateSupplierContentModal}
          deleteModalContent={returnSupplierDeleteContentModal}
          showTable={tableVisibility.suppliers}
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_EMPLOYEES)} 
          columns={employeesTableColumns} 
          data={employeesTableData}
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
          hasTranslation
          collapseItemsQuantity={2}
          editModalContent={returnEmployeeEditContentModal}
          addRowContent={returnCreateEmployeeContentModal}
          deleteModalContent={returnEmployeeDeleteContentModal}
          showTable={tableVisibility.employees}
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


