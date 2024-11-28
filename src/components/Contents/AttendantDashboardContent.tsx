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
import { BrazilStatesEnum, CountryEnum, ProductConditionEnum, ProductTypeEnum, RoleEnum } from '@/i18n/enums/DataKeyEnum'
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
import { compareJSONObjects } from '@/utils/compareJSONObjects'
import { CreateProductValidator, CreateProductValidatorData } from '@/validators/CreateProductValidator'
import { UpdateProductValidator, UpdateProductValidatorData } from '@/validators/UpdateProductValidator'
import { createProduct, deleteProduct, ICreateProduct, IUpdateProduct, updateProduct } from '@/http/routes/product.routes'
import { generateOptionsDataWithLabel } from '@/utils/generateOptionsDataWithLabel'
import SelectField from '../SelectField'
import { IProduct } from '@/interfaces/IProduct'
import { returnMask } from '@/utils/returnMask'

interface AttendantDashboardContentProps {}

const AttendantDashboardContent: React.FC<AttendantDashboardContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale()
  const { tableVisibility, toggleTable } = useTableVisibility();
  const [isLoaded, setIsLoaded] = useState(false);

  const createClientResetObject = {name: '', CPF: '', email: ''} as CreateClientValidatorData
  const createSupplierResetObject = {name: '', CNPJ: '', email: '', phone: '', CEP: ''} as CreateSupplierValidatorData
  const createProductResetObject = {condition: ProductConditionEnum.GOOD, cost: 0, price: 0, quantity: 1, description: ''} as CreateProductValidatorData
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

  const [createProductFormData, setCreateProductFormData] = useState<CreateProductValidatorData>(createProductResetObject)
  const [createProductFormErrors, setCreateProductFormErrors] = useState<{ [key in keyof CreateProductValidatorData]?: string }>({})
  const [updateProductFormData, setUpdateProductFormData] = useState<UpdateProductValidatorData>()
  const [updateProductFormErrors, setUpdateProductFormErrors] = useState<{ [key in keyof UpdateProductValidatorData]?: string }>({})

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
      title: translate(locale, TranslationKeysEnum.PRODUCTS_AND_SERVICES),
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

  const clientsMaskConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF),
      mask: returnMask.CPF
    },
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
      mask: returnMask.phone
    },
  ]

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
        CreateClientValidator.parse(createClientFormData)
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
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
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
            placeholder={returnMask.phone}
            mask={returnMask.phone}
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
              placeholder={returnMask.CEP}
              mask={returnMask.CEP}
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

      if (withClientAddress) {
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
      }

    } catch (error) {
      handleZodErrors<UpdateClientValidatorData>(locale, error, setUpdateClientFormErrors)
      handleZodErrors<UpdateClientAddressValidatorData>(locale, error, setUpdateClientAddressFormErrors)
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

    if (compareJSONObjects(updateClientAddressFormData, addressResetObject) && selectedClientWithAllData?.address) {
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
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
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
            placeholder={returnMask.phone}
            mask={returnMask.phone}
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
              placeholder={returnMask.CEP}
              mask={returnMask.CEP}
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

  const suppliersMaskConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.CNPJ),
      mask: returnMask.CNPJ
    },
    {
      columnName: translate(locale, TranslationKeysEnum.ZIP_CODE),
      mask: returnMask.CEP
    },
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
      mask: returnMask.phone
    },
  ]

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
            placeholder={returnMask.CNPJ}
            mask={returnMask.CNPJ}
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
            placeholder={returnMask.CEP}
            mask={returnMask.CEP}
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
            placeholder={returnMask.phone}
            mask={returnMask.phone}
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
            placeholder={returnMask.CNPJ}
            mask={returnMask.CNPJ}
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
            placeholder={returnMask.CEP}
            mask={returnMask.CEP}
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
            placeholder={returnMask.phone}
            mask={returnMask.phone}            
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

  // ################################ PRODUCT_PRODUCT ################################

  const productsTableColumns = [
    translate(locale, TranslationKeysEnum.ID),
    translate(locale, TranslationKeysEnum.CONDITION),
    translate(locale, TranslationKeysEnum.DESCRIPTION),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.COST),
    translate(locale, TranslationKeysEnum.QUANTITY),
    translate(locale, TranslationKeysEnum.LOCALIZATION),
    translate(locale, TranslationKeysEnum.SUPPLIER_ID),
  ];

  const productsColumnMapping = {
    row1: 'id',
    row2: 'condition',
    row3: 'description',
    row4: 'price',
    row5: 'cost',
    row6: 'quantity',
    row7: 'localization',
    row8: 'supplierName',
    storage1: 'supplierId'
  };

  const productsCurrencyConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.PRICE),
      locale: locale
    },
    {
      columnName: translate(locale, TranslationKeysEnum.COST),
      locale: locale
    }
  ]

  const returnCompanyDataPlusSupplierNameOnProducts = (company: any) => {
    if (company) {
      const { products, suppliers } = company;
    
      if (!products || !suppliers) return company;
    
      return {
        ...company,
        products: products.map((product: any) => {
          const supplier = suppliers.find(
            (supplier: any) => supplier.id === product.supplierId
          );
    
          return {
            ...product,
            supplierName: supplier ? supplier.name : undefined,
          };
        }),
      };
    } else return []
  };
  
  const companyDataWithSupplierNameOnProducts = returnCompanyDataPlusSupplierNameOnProducts(companyData) as ICompany;

  const companyDataOnlyProducts = !!companyData ? companyDataWithSupplierNameOnProducts?.products?.filter(product => (product.type === ProductTypeEnum.PRODUCT)) : []

  const productsTableData = generateTableData(locale, companyDataOnlyProducts, productsColumnMapping)

  const handleCreateProductFormDataChange = (field: keyof CreateProductValidatorData) => (value: string | number) => {
    setCreateProductFormData((prevData) => ({ ...prevData, [field]: value }));
    setCreateProductFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCreateProductSubmit = async (closeModal: () => void) => {
    try {
      CreateProductValidator.parse(createProductFormData)

      const entity: ICreateProduct = {
        type: ProductTypeEnum.PRODUCT,
        condition: createProductFormData?.condition,
        description: createProductFormData?.description,
        price: createProductFormData?.price,
        cost: createProductFormData?.cost,
        quantity: createProductFormData?.quantity,
        localization: createProductFormData?.localization,
        supplierId: createProductFormData?.supplierId,
      };

      await createProduct(entity)

      toast.success(translate(locale, TranslationKeysEnum.PRODUCT_CREATE_SUCCESS))
      
      loadCompanyData()
      setCreateProductFormData(createProductResetObject);
      closeModal();

    } catch (err) {
      handleZodErrors<CreateProductValidatorData>(locale, err, setCreateProductFormErrors)
    }
  }
    
  const suppliersOptions = generateOptionsDataWithLabel(companyData?.suppliers || [], 'name', 'id')

  const returnCreateProductContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.PRODUCT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateProductFormData(createProductResetObject); setCreateProductFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.CONDITION)}
            enumObject={ProductConditionEnum}
            value={createProductFormData?.condition || ''}
            onChange={handleCreateProductFormDataChange('condition')}
            error={createProductFormErrors.condition}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
            maxLength={200}
            value={createProductFormData?.description || ''}
            onChange={handleCreateProductFormDataChange('description')}
            error={createProductFormErrors.description}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={createProductFormData?.price || ''}
            onChange={value => handleCreateProductFormDataChange('price')(Number(value))}
            error={createProductFormErrors.price}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.COST)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={createProductFormData?.cost || ''}
            onChange={value => handleCreateProductFormDataChange('cost')(Number(value))}
            error={createProductFormErrors.cost}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.QUANTITY)}
            type='number'
            allowNumbersOnly
            value={createProductFormData?.quantity || ''}
            onChange={value => handleCreateProductFormDataChange('quantity')(Number(value))}
            error={createProductFormErrors.quantity}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.LOCALIZATION)}
            value={createProductFormData?.localization || ''}
            onChange={handleCreateProductFormDataChange('localization')}
            error={createProductFormErrors.localization}
          />
          <SelectField  
            label={translate(locale, TranslationKeysEnum.SUPPLIER)}
            showPartialValue
            options={suppliersOptions}
            searchActivated
            value={createProductFormData?.supplierId || ''}
            onChange={handleCreateProductFormDataChange('supplierId')}
            error={createProductFormErrors.supplierId}
          />
          </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleCreateProductSubmit(closeModal)}
        />
      </FormContainer>
    );
  };

  const handleUpdateProductFormDataChange = (field: keyof UpdateProductValidatorData) => (value: string | number) => {
    setUpdateProductFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateProductFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateProductSubmit = async (originalDataObject: Partial<IProduct>, closeModal: () => void) => {
    try {
      UpdateProductValidator.parse(updateProductFormData)

      if (originalDataObject?.id && updateProductFormData) {
        const entity: IUpdateProduct = {
          condition: updateProductFormData?.condition !== originalDataObject.condition ? updateProductFormData?.condition : undefined,
          description: updateProductFormData?.description !== originalDataObject.description ? updateProductFormData?.description : undefined,
          price: updateProductFormData?.price !== originalDataObject.price ? updateProductFormData?.price : undefined,
          cost: updateProductFormData?.cost !== originalDataObject.cost ? updateProductFormData?.cost : undefined,
          quantity: updateProductFormData?.quantity !== originalDataObject.quantity ? updateProductFormData?.quantity : undefined,
          localization: updateProductFormData?.localization !== originalDataObject.localization ? updateProductFormData?.localization : undefined,
          supplierId: updateProductFormData?.supplierId !== originalDataObject.supplierId ? updateProductFormData?.supplierId : undefined,
        };

        await updateProduct(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.PRODUCT_UPDATE_SUCCESS))
      }

      loadCompanyData()
      setUpdateProductFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateProductValidatorData>(locale, err, setUpdateProductFormErrors)
    }
  }

  const returnProductEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IProduct> = revertSingleRow(locale, data, productsColumnMapping);

    if (!updateProductFormData) {
      setUpdateProductFormData({
        condition: originalDataObject.condition,
        description: originalDataObject.description,
        price: originalDataObject.price,
        cost: originalDataObject.cost,
        quantity: originalDataObject.quantity,
        localization: originalDataObject?.localization,
        supplierId: originalDataObject?.supplierId,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.PRODUCT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateProductFormData(undefined); setUpdateProductFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.CONDITION)}
            enumObject={ProductConditionEnum}
            value={updateProductFormData?.condition || ''}
            onChange={handleUpdateProductFormDataChange('condition')}
            error={updateProductFormErrors.condition}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
            maxLength={200}
            value={updateProductFormData?.description || ''}
            onChange={handleUpdateProductFormDataChange('description')}
            error={updateProductFormErrors.description}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={updateProductFormData?.price || ''}
            onChange={value => handleUpdateProductFormDataChange('price')(Number(value))}
            error={updateProductFormErrors.price}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.COST)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={updateProductFormData?.cost || ''}
            onChange={value => handleUpdateProductFormDataChange('cost')(Number(value))}
            error={updateProductFormErrors.cost}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.QUANTITY)}
            type='number'
            allowNumbersOnly
            value={updateProductFormData?.quantity || ''}
            onChange={value => handleUpdateProductFormDataChange('quantity')(Number(value))}
            error={updateProductFormErrors.quantity}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.LOCALIZATION)}
            value={updateProductFormData?.localization || ''}
            onChange={handleUpdateProductFormDataChange('localization')}
            error={updateProductFormErrors.localization}
          />
          <SelectField  
            label={translate(locale, TranslationKeysEnum.SUPPLIER)}
            showPartialValue
            options={suppliersOptions}
            searchActivated
            value={updateProductFormData?.supplierId || ''}
            onChange={handleUpdateProductFormDataChange('supplierId')}
            error={updateProductFormErrors.supplierId}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateProductSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleDeleteProductSubmit = async (originalDataObject: Partial<IProduct>, closeModal: () => void) => {
    try {
      if (!!originalDataObject?.id) {

        await deleteProduct(originalDataObject?.id)

        toast.success(translate(locale, TranslationKeysEnum.PRODUCT_DELETE_SUCCESS))
      }

      loadCompanyData()
      closeModal();

    } catch (err) {}
  }

  const returnProductDeleteContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IProduct> = revertSingleRow(locale, data, productsColumnMapping);

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.PRODUCT)}
        description={originalDataObject.description || ''}
        isModal
        hasContentFade
        closeModal={closeModal}
      >
        <CustomButton
          text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleDeleteProductSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  // ################################ PRODUCT_SERVICE ################################

  const productsTypeServiceTableColumns = [
    translate(locale, TranslationKeysEnum.ID),
    translate(locale, TranslationKeysEnum.DESCRIPTION),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.COST),
  ];

  const productsTypeServiceColumnMapping = {
    row1: 'id',
    row2: 'description',
    row3: 'price',
    row4: 'cost',
  };

  const productsTypeServiceCurrencyConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.PRICE),
      locale: locale
    },
    {
      columnName: translate(locale, TranslationKeysEnum.COST),
      locale: locale
    }
  ]

  const companyDataOnlyProductsTypeService = !!companyData ? companyData?.products?.filter(product => (product.type === ProductTypeEnum.SERVICE)) : []

  const productsTypeServiceTableData = generateTableData(locale, companyDataOnlyProductsTypeService, productsTypeServiceColumnMapping)

  const handleCreateProductTypeServiceFormDataChange = (field: keyof CreateProductValidatorData) => (value: string | number) => {
    setCreateProductFormData((prevData) => ({ ...prevData, [field]: value }));
    setCreateProductFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCreateProductTypeServiceSubmit = async (closeModal: () => void) => {
    try {
      CreateProductValidator.parse(createProductFormData)

      const entity: ICreateProduct = {
        type: ProductTypeEnum.SERVICE,
        condition: ProductConditionEnum.GOOD,
        description: createProductFormData?.description,
        price: createProductFormData?.price,
        cost: createProductFormData?.cost,
        quantity: 1,
      };

      await createProduct(entity)

      toast.success(translate(locale, TranslationKeysEnum.SERVICE_CREATE_SUCCESS))
      
      loadCompanyData()
      setCreateProductFormData(createProductResetObject);
      closeModal();

    } catch (err) {
      handleZodErrors<CreateProductValidatorData>(locale, err, setCreateProductFormErrors)
    }
  }

  const returnCreateProductTypeServiceContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.SERVICE)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateProductFormData(createProductResetObject); setCreateProductFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
            maxLength={200}
            value={createProductFormData?.description || ''}
            onChange={handleCreateProductTypeServiceFormDataChange('description')}
            error={createProductFormErrors.description}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={createProductFormData?.price || ''}
            onChange={value => handleCreateProductTypeServiceFormDataChange('price')(Number(value))}
            error={createProductFormErrors.price}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.COST)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={createProductFormData?.cost || ''}
            onChange={value => handleCreateProductTypeServiceFormDataChange('cost')(Number(value))}
            error={createProductFormErrors.cost}
          />
          </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleCreateProductTypeServiceSubmit(closeModal)}
        />
      </FormContainer>
    );
  };

  const handleUpdateProductTypeServiceFormDataChange = (field: keyof UpdateProductValidatorData) => (value: string | number) => {
    setUpdateProductFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateProductFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateProductTypeServiceSubmit = async (originalDataObject: Partial<IProduct>, closeModal: () => void) => {
    try {
      UpdateProductValidator.parse(updateProductFormData)

      if (originalDataObject?.id && updateProductFormData) {
        const entity: IUpdateProduct = {
          description: updateProductFormData?.description !== originalDataObject.description ? updateProductFormData?.description : undefined,
          price: updateProductFormData?.price !== originalDataObject.price ? updateProductFormData?.price : undefined,
          cost: updateProductFormData?.cost !== originalDataObject.cost ? updateProductFormData?.cost : undefined,
        };

        await updateProduct(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.PRODUCT_UPDATE_SUCCESS))
      }

      loadCompanyData()
      setUpdateProductFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateProductValidatorData>(locale, err, setUpdateProductFormErrors)
    }
  }

  const returnProductTypeServiceEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IProduct> = revertSingleRow(locale, data, productsColumnMapping);

    if (!updateProductFormData) {
      setUpdateProductFormData({
        condition: originalDataObject.condition,
        description: originalDataObject.description,
        price: originalDataObject.price,
        cost: originalDataObject.cost,
        quantity: originalDataObject.quantity,
        localization: originalDataObject?.localization,
        supplierId: originalDataObject?.supplierId,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.SERVICE)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateProductFormData(undefined); setUpdateProductFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
            maxLength={200}
            value={updateProductFormData?.description || ''}
            onChange={handleUpdateProductTypeServiceFormDataChange('description')}
            error={updateProductFormErrors.description}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={updateProductFormData?.price || ''}
            onChange={value => handleUpdateProductTypeServiceFormDataChange('price')(Number(value))}
            error={updateProductFormErrors.price}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.COST)}
            maxLength={18}
            allowNumbersOnly
            currency={locale}
            value={updateProductFormData?.cost || ''}
            onChange={value => handleUpdateProductTypeServiceFormDataChange('cost')(Number(value))}
            error={updateProductFormErrors.cost}
          />
          <SelectField  
            label={translate(locale, TranslationKeysEnum.SUPPLIER)}
            showPartialValue
            options={suppliersOptions}
            searchActivated
            value={updateProductFormData?.supplierId || ''}
            onChange={handleUpdateProductTypeServiceFormDataChange('supplierId')}
            error={updateProductFormErrors.supplierId}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateProductTypeServiceSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleDeleteProductTypeServiceSubmit = async (originalDataObject: Partial<IProduct>, closeModal: () => void) => {
    try {
      if (!!originalDataObject?.id) {

        await deleteProduct(originalDataObject?.id)

        toast.success(translate(locale, TranslationKeysEnum.SERVICE_DELETE_SUCCESS))
      }

      loadCompanyData()
      closeModal();

    } catch (err) {}
  }

  const returnProductTypeServiceDeleteContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IProduct> = revertSingleRow(locale, data, productsColumnMapping);

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.SERVICE)}
        description={originalDataObject.description || ''}
        isModal
        hasContentFade
        closeModal={closeModal}
      >
        <CustomButton
          text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleDeleteProductTypeServiceSubmit(originalDataObject, closeModal)}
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

  const employeesMaskConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF),
      mask: returnMask.CPF
    },
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
      mask: returnMask.phone
    },
  ]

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
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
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
            placeholder={returnMask.phone}
            mask={returnMask.phone}            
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
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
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
            placeholder={returnMask.phone}
            mask={returnMask.phone}            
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
          maskConfig={clientsMaskConfig}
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
          maskConfig={suppliersMaskConfig}
          sortBy={translate(locale, TranslationKeysEnum.NAME)}
          hasTranslation
          collapseItemsQuantity={2}
          editModalContent={returnSupplierEditContentModal}
          addRowContent={returnCreateSupplierContentModal}
          deleteModalContent={returnSupplierDeleteContentModal}
          showTable={tableVisibility.suppliers}
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_PRODUCT)} 
          columns={productsTableColumns} 
          data={productsTableData}
          currencyConfig={productsCurrencyConfig}
          sortBy={translate(locale, TranslationKeysEnum.DESCRIPTION)}
          hasTranslation
          collapseItemsQuantity={2}
          editModalContent={returnProductEditContentModal}
          addRowContent={returnCreateProductContentModal}
          deleteModalContent={returnProductDeleteContentModal}
          showTable={tableVisibility.products}
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_SERVICE)} 
          columns={productsTypeServiceTableColumns} 
          data={productsTypeServiceTableData}
          currencyConfig={productsTypeServiceCurrencyConfig}
          sortBy={translate(locale, TranslationKeysEnum.DESCRIPTION)}
          collapseItemsQuantity={2}
          editModalContent={returnProductTypeServiceEditContentModal}
          addRowContent={returnCreateProductTypeServiceContentModal}
          deleteModalContent={returnProductTypeServiceDeleteContentModal}
          showTable={tableVisibility.products}
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_EMPLOYEES)} 
          columns={employeesTableColumns} 
          data={employeesTableData}
          maskConfig={employeesMaskConfig}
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


