import React, { useEffect, useState } from 'react'
import { styled,  } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { useLocale } from '../Contexts/LocaleContext'
import ButtonCards from '../ButtonCards'
import { UpdateOrderValidator, UpdateOrderValidatorData } from '@/validators/UpdateOrderValidator'
import { getCompany } from '@/http/routes/company.routes'
import { useCompany } from '../Contexts/CompanyContext'
import CustomTable from '../CustomTable'
import { UpdateClientValidator, UpdateClientValidatorData } from '@/validators/UpdateClientValidator'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { IClient } from '@/interfaces/IClient'
import { createClient, deleteClient, ICreateClientWithAddress, IUpdateClient, updateClient } from '@/http/routes/client.routes'
import { toast } from 'react-toastify'
import { handleZodErrors, setFieldError } from '@/utils/handleZodErrors'
import CustomButton from '../CustomButton'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import GridContentWrapper from '../GridContentWrapper'
import CheckboxWithLabel from '../CheckboxWithLabel'
import { UpdateClientAddressValidator, UpdateClientAddressValidatorData } from '@/validators/UpdateClientAddressValidator'
import SelectFieldEnum from '../SelectFieldEnum'
import { BrazilStatesEnum, CountryEnum, OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum, PaymentStatusEnum, ProductConditionEnum, ProductTypeEnum, RoleEnum, ServiceStatusEnum } from '@/i18n/enums/DataKeyEnum'
import { fetchAddressByCep, fetchClientDataByCPF } from '@/http/routes/external.routes'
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
import { IOrder } from '@/interfaces/IOrder'
import { CreateOrderValidator, CreateOrderValidatorData } from '@/validators/CreateOrderValidator'
import { createOrder, deleteOrder, ICreateOrder, IUpdateOrder, updateOrder } from '@/http/routes/order.routes'
import RowList from '../Specific/OrderRowList'
import { CreateOrderItemsArrayValidator, CreateOrderItemsArrayValidatorData, CreateOrderItemValidatorData } from '@/validators/CreateOrderItemsValidator'
import { handleZodErrorsOnArray } from '@/utils/handleZodErrorsOnArray'
import { UpdateOrderItemsArrayValidator, UpdateOrderItemsArrayValidatorData, UpdateOrderItemValidatorData } from '@/validators/UpdateOrderItemsValidator'
import CheckListDescription from '../Specific/CheckListDescription'
import { formatChecklistDescription } from '@/utils/formatChecklistDescription'
import { simulateInstallmentsOptions } from '@/utils/simulateInstallmentsOptions'
import Separator from '../Separator'
import PrintOrderButton from '../Specific/PrintOrderButton'

interface AttendantDashboardContentProps {}

const AttendantDashboardContent: React.FC<AttendantDashboardContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale()
  const { tableVisibility, toggleTable } = useTableVisibility();
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedChecklistResponses, setSelectedChecklistResponses] = useState<Record<string, boolean>>({});
  const [selectedServiceId, setSelectedServiceId] = useState<string>();

  const createClientResetObject = {name: '', CPF: ''} as CreateClientValidatorData
  const createOrderResetObject = {
    clientId: '',
    employeeId: '',
    type: OrderTypeEnum.SALE,
    status: OrderStatusEnum.PENDING,
    paymentMethod: PaymentMethodEnum.PIX,
    paymentStatus: PaymentStatusEnum.OPEN,
  } as CreateOrderValidatorData;
  const createOrderItemsResetObject = [{productId: '', quantity: 1}] as CreateOrderItemsArrayValidatorData;
  const createSupplierResetObject = {name: '', CNPJ: '', email: '', phone: '', CEP: ''} as CreateSupplierValidatorData
  const createProductResetObject = {condition: ProductConditionEnum.GOOD, cost: 0, price: 0, quantity: 1, description: ''} as CreateProductValidatorData
  const createEmployeeResetObject = {name: '', CPF: '', role: RoleEnum.ATTENDANT, phone: ''} as CreateEmployeeValidatorData 
  const addressResetObject = {city: '', country: 'Brasil', neighborhood: '', state: '', street: '', streetNumber: '', zipCode: ''} as CreateClientAddressValidatorData

  const [companyData, setCompanyData] = useState<ICompany>();
  const [searchingCPF, setSearchingCPF] = useState<boolean>(false)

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

  const [createOrderFormData, setCreateOrderFormData] = useState<CreateOrderValidatorData>(createOrderResetObject)
  const [createOrderFormErrors, setCreateOrderFormErrors] = useState<{ [key in keyof CreateOrderValidatorData]?: string }>({})
  const [updateOrderFormData, setUpdateOrderFormData] = useState<UpdateOrderValidatorData>()
  const [updateOrderFormErrors, setUpdateOrderFormErrors] = useState<{ [key in keyof UpdateOrderValidatorData]?: string }>({})

  const [createOrderItemsFormData, setCreateOrderItemsFormData] = useState<CreateOrderItemsArrayValidatorData>(createOrderItemsResetObject)
  const [createOrderItemsFormErrors, setCreateOrderItemsFormErrors] = useState<{ [key in keyof CreateOrderItemValidatorData]?: string }[]>([]);
  const [updateOrderItemsFormData, setUpdateOrderItemsFormData] = useState<UpdateOrderItemsArrayValidatorData>([])
  const [updateOrderItemsFormErrors, setUpdateOrderItemsFormErrors] = useState<{ [key in keyof UpdateOrderItemValidatorData]?: string }[]>([])

  const [orderIdToPrint, setOrderIdToPrint] = useState<string | undefined>()
  const [isMobile, setIsMobile] = useState(false);
    
    useEffect(() => {
      const checkScreenSize = () => {
        setIsMobile(window.innerWidth <= 1200);
      };
  
      checkScreenSize();
      window.addEventListener('resize', checkScreenSize);
      return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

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

  const returnClientsWithDebtStatus = (companyData: ICompany | undefined): IClient[] => {
    return (companyData?.clients || []).map((client) => {
      const hasOpenOrder = (companyData?.orders || []).some(
        (order) => order.clientId === client.id && order.paymentStatus === PaymentStatusEnum.OPEN
      );
  
      return {
        ...client,
        inDebt: hasOpenOrder ? TranslationKeysEnum.TRUE_LABEL : TranslationKeysEnum.FALSE_LABEL,
      };
    });
  };

  const clientsWithDebtStatus = returnClientsWithDebtStatus(companyData);

  const clientsTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
    translate(locale, TranslationKeysEnum.IN_DEBT),
  ];

  const clientsColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CPF',
    row4: 'email',
    row5: 'phone',
    row6: 'inDebt',
  }

  const clientColorConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.IN_DEBT),
      colors: { green: TranslationKeysEnum.FALSE_LABEL, red: TranslationKeysEnum.TRUE_LABEL}
    },
  ]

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

  const clientsTableData = generateTableData(locale, clientsWithDebtStatus, clientsColumnMapping)

  const handleCreateClientFormDataChange = (field: keyof CreateClientValidatorData) => (value: string) => {
    setCreateClientFormData((prevData) => ({ ...prevData, [field]: !!value ? value : undefined}));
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

  const returnCreateClientContentModal = (closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.CLIENT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateClientFormData(createClientResetObject); setCreateClientFormErrors({}); setWithClientAddress(false); setUpdateClientAddressFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
        <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF)}
            labelButtonIcon={{function: () => window.open('https://servicos.receita.fazenda.gov.br/servicos/cpf/consultasituacao/consultapublica.asp', '_blank'), iconPath: "/images/searchIcon.png"}}
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={createClientFormData?.CPF || ''}
            onChange={handleClientCPFDocumentChange}
            error={createClientFormErrors.CPF}
          />
          {searchingCPF ? <LoadingWrapperWithMarginTop><Loading size='sm'/></LoadingWrapperWithMarginTop> : <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            type='text'
            value={createClientFormData?.name || ''}
            onChange={handleCreateClientFormDataChange('name')}
            error={createClientFormErrors.name}
          />}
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
          align='start'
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
    setUpdateClientFormData((prevData) => ({ ...prevData, [field]: !!value ? value : undefined}));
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
        setWithClientAddress(false)
        setUpdateClientFormData(undefined);
        setUpdateClientAddressFormData(addressResetObject);
        closeModal();
      }

    } catch (error) {
      handleZodErrors<UpdateClientValidatorData>(locale, error, setUpdateClientFormErrors)
      handleZodErrors<UpdateClientAddressValidatorData>(locale, error, setUpdateClientAddressFormErrors)
    }
  }

  const disableClientsCustomModalContentFunction = (rowData?: { [key: string]: any }) => {
    if (rowData) {
      const originalDataRow = revertSingleRow(locale, rowData, clientsColumnMapping) as IClient
      return !originalDataRow.phone
    }
  
    return false
  }

  const returnClientWhatsappMessageContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IClient> = data ? revertSingleRow(locale, data, clientsColumnMapping) : {};

    const handleWhatsAppContact = (phoneNumber: string | undefined) => {
      if (phoneNumber) {
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${companyData?.textMessage ? companyData.textMessage : ''}`;
        window.open(whatsappUrl, "_blank");
      }
    };
  
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.CONTACT_WITH)}
        description={!!originalDataObject?.phone ? originalDataObject.name : undefined}
        isModal
        hasContentFade
        closeModal={closeModal}
      > 
      {!originalDataObject?.phone ?
      <WrapperWithMarginTop>
        <TextWarning>{translate(locale, TranslationKeysEnum.CLIENT_NO_PHONE_NUMBER)}</TextWarning>
      </WrapperWithMarginTop>
      :
      <>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CONTACT)} 
          onClick={() => handleWhatsAppContact(originalDataObject?.phone)} 
        />
      </>}
      </FormContainer>
    );
  };

  const returnClientEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalClientDataObject: Partial<IClient> = data ? revertSingleRow(locale, data, clientsColumnMapping) : {};

    if (!updateClientFormData) {
      setUpdateClientFormData({
        name: originalClientDataObject?.name || undefined,
        CPF: originalClientDataObject?.CPF || undefined,
        email: originalClientDataObject?.email || undefined,
        phone: originalClientDataObject?.phone || undefined,
      });
    }

    const selectedClientWithAllData = (companyData?.clients || []).find((client) => client.id === originalClientDataObject.id);

    if (compareJSONObjects(updateClientAddressFormData, addressResetObject) && selectedClientWithAllData?.address) {
      setWithClientAddress(true)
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
          setWithClientAddress(false)
          setUpdateClientFormData(undefined); 
          setUpdateClientFormErrors({});
          setUpdateClientAddressFormData(addressResetObject);
          setUpdateClientAddressFormErrors({});
        }}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF)}
            labelButtonIcon={{function: () => window.open('https://servicos.receita.fazenda.gov.br/servicos/cpf/consultasituacao/consultapublica.asp', '_blank'), iconPath: "/images/searchIcon.png"}}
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
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            type='text'
            value={updateClientFormData?.name || ''}
            onChange={handleUpdateClientFormDataChange('name')}
            error={updateClientFormErrors.name}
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
          align='start'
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

  const returnClientDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IClient> = data ? revertSingleRow(locale, data, clientsColumnMapping) : {};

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

// ################################ ORDERS ################################

const getCreateOrderItemsTotalPrice = (): number => {
  if (!createOrderItemsFormData || !companyData?.products) return 0;

  return createOrderItemsFormData.reduce((total, orderItem) => {
    const product = (companyData.products || []).find(
      (product) => product.id === orderItem.productId
    );

    if (!product) return total;

    const itemTotal = ((product.price || 0) - (orderItem.discount || 0)) * orderItem.quantity;
    return total + Math.max(0, itemTotal);
  }, 0);
};

function transformOrder(order: IOrder, clients: IClient[], employees: IEmployee[]) {
  const client = clients.find(client => client.id === order.clientId);
  const employee = employees.find(employee => employee.id === order.employeeId);

  return {
    ...order,
    clientName: client?.name || null,
    clientCPF: client?.CPF || null,
    employeeName: employee?.name || null,
    numberOfItems: order.orderItems?.length || 0
  };
}

const transformedOrders = (companyData?.orders || [])?.map(order =>
  transformOrder(order, (companyData?.clients || []), (companyData?.employees || []))
);


const ordersTableColumns = [
  translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER),
  translate(locale, TranslationKeysEnum.CREATED_AT),
  translate(locale, TranslationKeysEnum.PRICE),
  translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
  translate(locale, TranslationKeysEnum.PAYMENT_STATUS),
  translate(locale, TranslationKeysEnum.ITEMS),
  translate(locale, TranslationKeysEnum.ATTENDANT_NAME),
  translate(locale, TranslationKeysEnum.CLIENT_NAME),
  translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS),
];

const ordersColorConfig = [
  {
    columnName: translate(locale, TranslationKeysEnum.PAYMENT_STATUS),
    colors: { green: PaymentStatusEnum.FULFILLED, red: PaymentStatusEnum.OPEN}
  },
  {
    columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS),
    colors: { yellow: OrderStatusEnum.PENDING, green: OrderStatusEnum.COMPLETED, red: OrderStatusEnum.CANCELED}
  },
]

const ordersColumnMapping = {
  row1: 'number',
  row2: 'createdAt',
  row3: 'price',
  row4: 'paymentMethod',
  row5: 'paymentStatus',
  row6: 'numberOfItems',
  row7: 'employeeName',
  row8: 'clientName',
  row9: 'status',
  storage1: 'id',
  storage2: 'type',
  storage4: 'clientId',
  storage5: 'clientCPF',
  storage6: 'employeeId',
  storage7: 'IMEI',
  storage8: 'description',
  storage9: 'payDate',
  storage10: 'firstDueDate',
  storage11: 'dueDate',
  storage12: 'numberOfInstallments',
  storage13: 'interest',
  storage14: 'amountPaid',
}

const ordersMaskConfig = [
  {
    columnName: translate(locale, TranslationKeysEnum.CLIENT_CPF),
    mask: returnMask.CPF
  },
]

const ordersCurrencyConfig = [
  {
    columnName: translate(locale, TranslationKeysEnum.PRICE),
  },
]

const ordersTableData = generateTableData(locale, transformedOrders, ordersColumnMapping)

const handleCreateOrderFormDataChange = (field: keyof CreateOrderValidatorData) => (value: string | number | undefined) => {
  setCreateOrderFormData((prevData) => {
    const updatedData = { ...prevData, [field]: value };

    if (field === "IMEI" && value === '') {
      updatedData.IMEI = undefined;
    }

    if (field === "payDate" && value === '') {
      updatedData.payDate = undefined;
    }

    if (field === "paymentMethod") {
      if (value === PaymentMethodEnum.INSTALLMENTS) {
        updatedData.payDate = undefined;
        updatedData.firstDueDate = '';
        updatedData.dueDate = 0;
        updatedData.numberOfInstallments = 0;
        updatedData.interest = 0;
        updatedData.amountPaid = 0;
      } else {
        updatedData.firstDueDate = undefined;
        updatedData.dueDate = undefined;
        updatedData.numberOfInstallments = undefined;
        updatedData.interest = undefined;
        updatedData.amountPaid = undefined;
      }
    }

    if (field === "type") {
      setCreateOrderItemsFormData(createOrderItemsResetObject)
    }

    if (!!updatedData.firstDueDate && !!updatedData.dueDate && !!updatedData.numberOfInstallments) {
      setFieldError('paymentMethod', undefined, setCreateOrderFormErrors);
    }

    return updatedData;
  });

  setCreateOrderFormErrors((prevErrors) => ({
    ...prevErrors,
    [field]: undefined,
    ...(field === "paymentMethod" && {
      payDate: undefined,
      firstDueDate: undefined,
      dueDate: undefined,
      numberOfInstallments: undefined,
      interest: undefined,
    }),
  }));
};

const handleCreateOrderItemsChange = (
  index: number,
  field: keyof CreateOrderItemValidatorData
) => (value: string | number | undefined) => {
  setCreateOrderItemsFormData((prevData) =>
    prevData.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    )
  );
  setCreateOrderItemsFormErrors((prevErrors) =>
    prevErrors.map((error, idx) =>
      idx === index ? { ...error, [field]: undefined } : error
    )
  );
};

const removeCreateOrderItem = (index: number) => {
  setCreateOrderItemsFormData((prevData) =>
    prevData.filter((_, idx) => idx !== index)
  );

  setCreateOrderItemsFormErrors((prevErrors) =>
    prevErrors.filter((_, idx) => idx !== index)
  );
};

const addCreateOrderItem = () => {
  setCreateOrderItemsFormData((prevData) => [
    ...prevData,
    { productId: "", quantity: 1 },
  ]);

  setCreateOrderItemsFormErrors((prevErrors) => [
    ...prevErrors,
    {},
  ]);
};

const handleCreateOrderSubmit = async (closeModal: () => void) => {
  try {
    CreateOrderValidator.parse(createOrderFormData)
    CreateOrderItemsArrayValidator.parse(createOrderItemsFormData)
    
    const checklistDescription = formatChecklistDescription(locale, selectedChecklistResponses);
    
    const entity: ICreateOrder = {
      IMEI: createOrderFormData?.IMEI,
      clientId: createOrderFormData?.clientId,
      employeeId: createOrderFormData?.employeeId,
      type: createOrderFormData?.type,
      status: createOrderFormData.type === OrderTypeEnum.SERVICE ? createOrderFormData?.status : OrderStatusEnum.COMPLETED,
      payDate: createOrderFormData?.payDate,
      paymentMethod: createOrderFormData?.paymentMethod,
      paymentStatus: createOrderFormData?.paymentStatus,
      firstDueDate: createOrderFormData?.firstDueDate,
      dueDate: createOrderFormData?.dueDate,
      numberOfInstallments: createOrderFormData?.numberOfInstallments,
      interest: createOrderFormData?.interest,
      amountPaid: createOrderFormData?.amountPaid,
      description: `${createOrderFormData?.description || ""} ${checklistDescription}`,
      orderItems: createOrderItemsFormData?.map((item) => ({
        productId: item?.productId,
        quantity: item?.quantity,
        discount: item?.discount,
        service: { 
          employeeId: item?.employeeId 
        } 
      })),
    };
    
    const createdOrderResponse = await createOrder(entity)

    toast.success(translate(locale, TranslationKeysEnum.ORDER_CREATE_SUCCESS))

    if (createdOrderResponse.id) {
      setOrderIdToPrint(createdOrderResponse.id)
    }
    
    loadCompanyData()
    setCreateOrderFormData(createOrderResetObject);
    setCreateOrderItemsFormData(createOrderItemsResetObject)
    closeModal();

  } catch (err) {
    handleZodErrors<CreateOrderValidatorData>(locale, err, setCreateOrderFormErrors)
    handleZodErrorsOnArray<CreateOrderItemValidatorData>(locale, err, setCreateOrderItemsFormErrors)
  }
}

const employeesOptions = generateOptionsDataWithLabel(companyData?.employees || [], 'name', 'id', ['CPF'])
const clientsOptions = generateOptionsDataWithLabel(companyData?.clients || [], 'name', 'id', ['CPF'])
const createOrderPrice = getCreateOrderItemsTotalPrice()

const simulateOptions = simulateInstallmentsOptions(locale, createOrderPrice, createOrderFormData?.numberOfInstallments, createOrderFormData?.interest)

const returnCreateOrderContentModal = (closeModal: () => void) => {
  return (
    <FormContainer
      title={translate(locale, TranslationKeysEnum.ORDER)}
      isModal
      size='xl'
      hasContentFade
      closeModal={closeModal}
      resetDataFunction={() => {setCreateOrderFormData(createOrderResetObject); setCreateOrderFormErrors({}); setCreateOrderItemsFormData(createOrderItemsResetObject); setCreateOrderItemsFormErrors([]); setSelectedChecklistResponses({});}}
    > 
      <GridContentWrapper columnQuantity={isMobile ? 2 : 4}>
        <SelectField  
          label={translate(locale, TranslationKeysEnum.ATTENDANT_NAME)}
          labelButtonIcon={{modalContent: returnCreateEmployeeContentModal, iconPath: "/images/addIcon.png"}}
          showPartialValue
          options={employeesOptions}
          searchActivated
          value={createOrderFormData?.employeeId || ''}
          onChange={handleCreateOrderFormDataChange('employeeId')}
          error={createOrderFormErrors.employeeId}
        />
        <SelectField  
          label={translate(locale, TranslationKeysEnum.CLIENT)}
          labelButtonIcon={{modalContent: returnCreateClientContentModal, iconPath: "/images/addIcon.png"}}
          showPartialValue
          options={clientsOptions}
          searchActivated
          value={createOrderFormData?.clientId || ''}
          onChange={handleCreateOrderFormDataChange('clientId')}
          error={createOrderFormErrors.clientId}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.TYPE)}
          enumObject={OrderTypeEnum}
          value={createOrderFormData?.type || ''}
          onChange={handleCreateOrderFormDataChange('type')}
          error={createOrderFormErrors.type}
        />
        {createOrderFormData.type === OrderTypeEnum.SERVICE && <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS)}
          enumObject={OrderStatusEnum}
          value={createOrderFormData?.status || ''}
          onChange={handleCreateOrderFormDataChange('status')}
          error={createOrderFormErrors.status}
        />}
        <InputField
          label={translate(locale, TranslationKeysEnum.PRICE)}
          disabled
          maxLength={18}
          allowNumbersOnly
          currency
          value={createOrderPrice}
          onChange={() => {}}
        />
        <InputField
          label={translate(locale, TranslationKeysEnum.IMEI)}
          labelButtonIcon={{function: () => window.open('https://www.gov.br/anatel/pt-br/assuntos/celular-legal/consulte-sua-situacao', '_blank'), iconPath: "/images/searchIcon.png"}}
          value={createOrderFormData?.IMEI || ''}
          onChange={handleCreateOrderFormDataChange('IMEI')}
          error={createOrderFormErrors.IMEI}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD)}
          enumObject={PaymentMethodEnum}
          value={createOrderFormData?.paymentMethod || ''}
          onChange={handleCreateOrderFormDataChange('paymentMethod')}
          error={createOrderFormErrors.paymentMethod}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.PAYMENT_STATUS)}
          enumObject={PaymentStatusEnum}
          value={createOrderFormData?.paymentStatus || ''}
          onChange={handleCreateOrderFormDataChange('paymentStatus')}
          error={createOrderFormErrors.paymentStatus}
        />
        {createOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS && (
          <InputField
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAY_DATE)}
            type="date"
            value={createOrderFormData?.payDate || ''}
            onChange={(value) => handleCreateOrderFormDataChange('payDate')(value)}
            error={createOrderFormErrors.payDate}
          />
        )}
      </GridContentWrapper>
      { createOrderFormData?.paymentMethod === PaymentMethodEnum.INSTALLMENTS && <WrapperWithMarginTop><Separator size='equal'/></WrapperWithMarginTop>}
      { createOrderFormData?.paymentMethod === PaymentMethodEnum.INSTALLMENTS && <GridContentWrapper columnQuantity={isMobile ? 2 : 4}>
        <InputField
          disabled={createOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.FIRST_DUE_DATE)}
          type="date"
          value={createOrderFormData?.firstDueDate || ''}
          onChange={(value) => handleCreateOrderFormDataChange('firstDueDate')(value)}
          error={createOrderFormErrors.firstDueDate}
        />
        <InputField
          disabled={createOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.DUE_DATE)}
          allowNumbersOnly
          maxLength={2}
          value={createOrderFormData?.dueDate || ''}
          onChange={(value) => handleCreateOrderFormDataChange('dueDate')(Number(value))}
          error={createOrderFormErrors.dueDate}
        />
        <InputField
          disabled={createOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.NUMBER_OF_INSTALLMENTS)}
          allowNumbersOnly
          maxLength={2}
          value={createOrderFormData?.numberOfInstallments || ''}
          onChange={(value) =>
            handleCreateOrderFormDataChange('numberOfInstallments')(Number(value))
          }
          error={createOrderFormErrors.numberOfInstallments}
        />
        <InputField
          disabled={createOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.INTEREST)}
          isFloatNumber
          maxLength={5}
          endSymbol='%'
          value={createOrderFormData?.interest || ''}
          onChange={(value) =>
            handleCreateOrderFormDataChange('interest')(Number(value))
          }
          error={createOrderFormErrors.interest}
        />
        <SelectField
          label={translate(locale, TranslationKeysEnum.INSTALLMENT_SIMULATION)}
          options={simulateOptions}
          value={simulateOptions[0]?.value || ''}
          onChange={() => {}}
        />
        <InputField
          label={translate(locale, TranslationKeysEnum.AMOUNT_PAID)}
          allowNumbersOnly
          currency
          value={createOrderFormData?.amountPaid || 0}
          onChange={(value) => handleCreateOrderFormDataChange('amountPaid')(Number(value))}
          error={createOrderFormErrors.amountPaid}
        />
      </GridContentWrapper>}
      { createOrderFormData?.paymentMethod === PaymentMethodEnum.INSTALLMENTS && <WrapperWithMarginTop><Separator size='equal'/></WrapperWithMarginTop>}
      <RowList
        productModalContents={
          {
            product: {addModalContent: returnCreateProductContentModal, editModalContent: returnProductEditContentModal, columnMapping: companyData?.hasCost ? productsColumnMapping : productsWithoutCostColumnMapping},
            service: {addModalContent: returnCreateProductTypeServiceContentModal, editModalContent: returnProductTypeServiceEditContentModal, columnMapping: companyData?.hasCost ? productsTypeServiceColumnMapping : productsTypeServiceWithoutCostColumnMapping}
          }
        }
        companyData={companyData}
        orderType={createOrderFormData.type}
        orderItemsData={createOrderItemsFormData}
        orderFormErrors={createOrderItemsFormErrors}
        handleOrderItemsFormDataChange={handleCreateOrderItemsChange}
        removeOrderItem={removeCreateOrderItem}
        addOrderItem={addCreateOrderItem}
        />
      {!!((companyData?.lists || []).length > 0) && (createOrderFormData.type === OrderTypeEnum.SERVICE) && <CheckListDescription
        companyData={companyData}
        onChecklistUpdate={(responses) => setSelectedChecklistResponses(responses)}
      />}
      <InputField
          label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
          isTextArea
          value={createOrderFormData?.description || ''}
          onChange={handleCreateOrderFormDataChange('description')}
          error={createOrderFormErrors.description}
        />
      <CustomButton
        text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
        size="max"
        variant="primary"
        onClick={() => handleCreateOrderSubmit(closeModal)}
      />
    </FormContainer>
  );
};

const handleUpdateOrderFormDataChange = (field: keyof UpdateOrderValidatorData, originalDataObject?: Partial<IOrder>) => (value: string | number | undefined) => {
  setUpdateOrderFormData((prevData) => {
    const updatedData = { ...prevData, [field]: value };

    if (field === "IMEI" && value === '') {
      updatedData.IMEI = undefined;
    }

    if (field === "payDate" && value === '') {
      updatedData.payDate = undefined;
    }

    if (field === "paymentMethod") {
      if (value !== PaymentMethodEnum.INSTALLMENTS) {
        updatedData.payDate = originalDataObject?.payDate || undefined
        updatedData.firstDueDate =  undefined
        updatedData.dueDate =  undefined
        updatedData.numberOfInstallments = undefined
        updatedData.interest = undefined
        updatedData.amountPaid = undefined
      } 
      else {
        updatedData.payDate = undefined
        updatedData.firstDueDate = originalDataObject?.firstDueDate || undefined
        updatedData.dueDate = originalDataObject?.dueDate || undefined
        updatedData.numberOfInstallments = originalDataObject?.numberOfInstallments || undefined
        updatedData.interest = originalDataObject?.interest || undefined
        updatedData.amountPaid = originalDataObject?.amountPaid || undefined
      }
    }

    if (field === "type") {
      setUpdateOrderItemsFormData([])
    }

    if (!!updatedData.firstDueDate && !!updatedData.dueDate && !!updatedData.numberOfInstallments) {
      setFieldError('paymentMethod', undefined, setCreateOrderFormErrors);
    }

    return updatedData;
  });

  setUpdateOrderFormErrors((prevErrors) => ({
    ...prevErrors,
    [field]: undefined,
    ...(field === "paymentMethod" && {
      payDate: undefined,
      firstDueDate: undefined,
      dueDate: undefined,
      numberOfInstallments: undefined,
      interest: undefined,
    }),
  }));
};

const handleUpdateOrderItemsChange = (
  index: number,
  field: keyof UpdateOrderItemValidatorData
) => (value: string | number | undefined) => {
  setUpdateOrderItemsFormData((prevData) =>
    prevData.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    )
  );
  setUpdateOrderItemsFormErrors((prevErrors) =>
    prevErrors.map((error, idx) =>
      idx === index ? { ...error, [field]: undefined } : error
    )
  );
};

const handleUpdateOrderSubmit = async (originalDataObject: Partial<IOrder>, closeModal: () => void) => {
  try {
    UpdateOrderValidator.parse(updateOrderFormData)
    UpdateOrderItemsArrayValidator.parse(updateOrderItemsFormData)

    if (originalDataObject?.id && updateOrderFormData && updateOrderItemsFormData) {
      const orderItemsOriginalDataObject = companyData?.orders?.find(order => order.id === originalDataObject.id)?.orderItems || []

      const entity: IUpdateOrder = {
        IMEI: updateOrderFormData?.IMEI !== originalDataObject?.IMEI ? updateOrderFormData.IMEI : undefined,
        clientId: updateOrderFormData?.clientId !== originalDataObject?.clientId ? updateOrderFormData.clientId : undefined,
        employeeId: updateOrderFormData?.employeeId !== originalDataObject?.employeeId ? updateOrderFormData.employeeId : undefined,
        type: updateOrderFormData?.type !== originalDataObject?.type ? updateOrderFormData?.type : undefined,
        status: updateOrderFormData?.status !== originalDataObject?.status ? updateOrderFormData?.status : undefined,
        payDate: updateOrderFormData?.payDate !== originalDataObject?.payDate ? updateOrderFormData.payDate : undefined,
        paymentMethod: updateOrderFormData?.paymentMethod || undefined,
        paymentStatus: updateOrderFormData?.paymentStatus !== originalDataObject?.paymentStatus ? updateOrderFormData.paymentStatus : undefined,
        firstDueDate: updateOrderFormData?.firstDueDate || undefined,
        dueDate: updateOrderFormData?.dueDate || undefined,
        numberOfInstallments: updateOrderFormData?.numberOfInstallments || undefined,
        interest: updateOrderFormData?.interest || undefined,
        description: updateOrderFormData?.description !== originalDataObject?.description ? updateOrderFormData.description : undefined,
        orderItems: updateOrderItemsFormData?.map((item, index) => ({
          id: item.id,
          productId: item.productId,
          quantity: item?.quantity !== orderItemsOriginalDataObject[index]?.quantity ? item.quantity : undefined,
          discount: item?.discount !== orderItemsOriginalDataObject[index]?.discount ? item.discount : undefined,
          service: {
            employeeId: item.employeeId !== orderItemsOriginalDataObject[index]?.service?.employeeId ? item.employeeId : undefined,
          }
        })),
      };
      
      await updateOrder(originalDataObject.id, entity)
  
      toast.success(translate(locale, TranslationKeysEnum.ORDER_UPDATE_SUCCESS))
      
    }
    
    loadCompanyData()
    setUpdateOrderFormData(undefined);
    setUpdateOrderFormErrors({})
    setUpdateOrderItemsFormData([])
    closeModal();

  } catch (err) {
    handleZodErrors<UpdateOrderValidatorData>(locale, err, setUpdateOrderFormErrors)
    handleZodErrorsOnArray<UpdateOrderItemValidatorData>(locale, err, setUpdateOrderItemsFormErrors)
  }
}

const getUpdateOrderItemsTotalPrice = (): number => {
  if (updateOrderItemsFormData.length < 1 || !companyData?.products) return 0;

  return updateOrderItemsFormData.reduce((total, orderItem) => {
    const product = (companyData.products || []).find(
      (product) => product.id === orderItem.productId
    );

    const itemTotal = ((orderItem?.registeredProductPrice ? orderItem.registeredProductPrice : (product?.price || 0)) - (orderItem.discount || 0)) * (orderItem.quantity || 1);
    return total + Math.max(0, itemTotal);
  }, 0);
};

const updateOrderPrice = getUpdateOrderItemsTotalPrice()

const simulateOnUpdateOptions = simulateInstallmentsOptions(locale, updateOrderPrice, updateOrderFormData?.numberOfInstallments, updateOrderFormData?.interest)

const removeUpdateOrderItem = (index: number) => {
  setUpdateOrderItemsFormData((prevData) =>
    prevData.filter((_, idx) => idx !== index)
  );

  setUpdateOrderItemsFormErrors((prevErrors) =>
    prevErrors.filter((_, idx) => idx !== index)
  );
};

const addUpdateOrderItem = () => {
  setUpdateOrderItemsFormData((prevData) => [
    ...prevData,
    { productId: "", quantity: 1 },
  ]);
}

const getAllServices = () => {
  return (companyData?.orders || []).flatMap((order) =>
    order.orderItems
      .filter((item) => item.service)
      .map((item) => {
        const employee = companyData?.employees?.find(
          (emp) => emp.id === item.service?.employeeId
        );

        return {
          id: item.service?.id,
          orderId: order.id,
          orderNumber: order.number,
          serviceId: item.service?.id,
          productDescription: item.product?.description,
          employeeId: item.service?.employeeId,
          employeeName: employee?.name || undefined,
          status: item.service?.status,
          hasReport: !!item.service?.report,
          report: item.service?.report,
        };
      })
  );
};


const getServicesByOrderId = (orderId: string) => {
  const order = companyData?.orders?.find((o) => o.id === orderId);

  if (!order) {
    return [];
  }

  return order.orderItems
    .filter((item) => item.service)
    .map((item) => {
      const employee = companyData?.employees?.find(
        (emp) => emp.id === item.service?.employeeId
      );

      return {
        id: item.service?.id,
        orderId: order.id,
        orderNumber: order.number,
        serviceId: item.service?.id,
        productDescription: item.product?.description,
        employeeId: item.service?.employeeId,
        employeeName: employee?.name || undefined,
        status: item.service?.status,
        hasReport: !!item.service?.report,
        report: item.service?.report,
      };
    });
};

const handleServiceRowClick = (rowData: { [key: string]: any }) => {
  if (rowData.row5 === translate(locale, TranslationKeysEnum.TRUE_LABEL)) {
    setSelectedServiceId(rowData.storage1 === selectedServiceId ? null : rowData.storage1);
  }
};

const returnServiceReportModal = (closeModal: () => void) => {
  const services = getAllServices()
  const selectedService = services.find(service => service.id === selectedServiceId)

  return (
    <FormContainer
      title={translate(locale, TranslationKeysEnum.TECHNICAL_REPORT)}
      description={selectedService?.productDescription || ''}
      isModal
      size='xl'
      hasContentFade
      closeModal={closeModal}
      resetDataFunction={() => {setUpdateOrderFormData(undefined); setUpdateOrderFormErrors({}); setUpdateOrderItemsFormData([]); setUpdateOrderItemsFormErrors([]); }}
    > 
    <InputField isTextArea value={selectedService?.report || ''} onChange={() => {}} disabled/>
    </FormContainer>
  );
}

const disableOrdersCustomModalContentFunction = (rowData?: { [key: string]: any }) => {
  if (rowData) {
    const originalDataRow = revertSingleRow(locale, rowData, ordersColumnMapping) as IOrder
    return originalDataRow.type === OrderTypeEnum.SALE
  }

  return false
}

const returnOrderReportContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
  const originalDataObject: Partial<IOrder> = data ? revertSingleRow(locale, data, ordersColumnMapping) : {};

  const servicesGroupedByOrder = getServicesByOrderId(originalDataObject?.id || '');

  const servicesTableColumns = [
      translate(locale, TranslationKeysEnum.ORDER_NUMBER),
      translate(locale, TranslationKeysEnum.DESCRIPTION),
      translate(locale, TranslationKeysEnum.RESPONSIBLE_TECHNICIAN),
      translate(locale, TranslationKeysEnum.STATUS),
      translate(locale, TranslationKeysEnum.HAS_REPORT),
    ];
  
  const servicesColorConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.STATUS),
      colors: { green: ServiceStatusEnum.COMPLETED, red: ServiceStatusEnum.PENDING, yellow: ServiceStatusEnum.AWAITING_ADJUSTMENT}
    },
  ]

  const servicesColumnMapping = {
    row1: 'orderNumber',
    row2: 'productDescription',
    row3: 'employeeName',
    row4: 'status',
    row5: 'hasReport',
    storage1: 'id',
    storage2: 'report'
  }

  const servicesTableData = generateTableData(locale, servicesGroupedByOrder, servicesColumnMapping)

  return (
    <FormContainer
      title={translate(locale, TranslationKeysEnum.REPORT)}
      description={`${translate(locale, TranslationKeysEnum.ORDER_NUMBER)} ${originalDataObject.number}`}
      isModal
      size='xl'
      hasContentFade
      closeModal={closeModal}
      resetDataFunction={() => {setUpdateOrderFormData(undefined); setUpdateOrderFormErrors({}); setUpdateOrderItemsFormData([]); setUpdateOrderItemsFormErrors([]); }}
    > 
    {!!selectedServiceId && returnServiceReportModal(() => setSelectedServiceId(undefined))}
    <CustomTable title={translate(locale, TranslationKeysEnum.JOBS)} 
      columns={servicesTableColumns}
      colorConfig={servicesColorConfig}
      data={servicesTableData}
      sortBy={translate(locale, TranslationKeysEnum.NAME)}
      onRowClick={handleServiceRowClick}
      hasTranslation
    />
    </FormContainer>
  );
};

const returnOrderEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
  const originalDataObject: Partial<IOrder> = data ? revertSingleRow(locale, data, ordersColumnMapping) : {};

    if (!updateOrderFormData) {
      setUpdateOrderFormData({
        IMEI: originalDataObject?.IMEI || undefined,
        clientId: originalDataObject?.clientId || undefined,
        employeeId: originalDataObject?.employeeId || undefined,
        type: originalDataObject?.type || undefined,
        status: originalDataObject?.status || undefined,
        payDate: originalDataObject?.payDate || undefined,
        paymentMethod: originalDataObject?.paymentMethod || undefined,
        paymentStatus: originalDataObject?.paymentStatus || undefined,
        firstDueDate: originalDataObject?.firstDueDate || undefined,
        dueDate: originalDataObject?.dueDate || undefined,
        numberOfInstallments: originalDataObject?.numberOfInstallments || undefined,
        interest: originalDataObject?.interest || undefined,
        amountPaid: originalDataObject?.amountPaid || undefined,
        description: originalDataObject?.description || undefined,
      });
    }

    if (updateOrderItemsFormData.length < 1) {
      const selectedOrderItems = companyData?.orders?.find(order => order.id === originalDataObject.id)?.orderItems || []
      const formattedOrderItems: UpdateOrderItemValidatorData[] = selectedOrderItems.map(item => ({
        id: item.id,
        productId: item?.productId || undefined,
        registeredProductPrice: item.registeredProductPrice || undefined,
        discount: item?.discount ? item.discount : 0,
        quantity: item?.quantity || undefined,
        employeeId: item?.service?.employeeId || undefined
      }))

      setUpdateOrderItemsFormData(formattedOrderItems);
    }

  return (
    <FormContainer
      title={translate(locale, TranslationKeysEnum.ORDER)}
      description={`${translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER)} ${originalDataObject.number}`}
      isModal
      size='xl'
      hasContentFade
      closeModal={closeModal}
      resetDataFunction={() => {setUpdateOrderFormData(undefined); setUpdateOrderFormErrors({}); setUpdateOrderItemsFormData([]); setUpdateOrderItemsFormErrors([]); }}
    > 
      <GridContentWrapper columnQuantity={isMobile ? 2 : 4}>
        <SelectField  
          label={translate(locale, TranslationKeysEnum.ATTENDANT_NAME)}
          labelButtonIcon={{modalContent: returnCreateEmployeeContentModal, iconPath: "/images/addIcon.png"}}
          showPartialValue
          options={employeesOptions}
          searchActivated
          value={updateOrderFormData?.employeeId || ''}
          onChange={handleUpdateOrderFormDataChange('employeeId')}
          error={updateOrderFormErrors.employeeId}
        />
        <SelectField  
          label={translate(locale, TranslationKeysEnum.CLIENT)}
          labelButtonIcon={{modalContent: returnCreateClientContentModal, iconPath: "/images/addIcon.png"}}
          showPartialValue
          options={clientsOptions}
          searchActivated
          value={updateOrderFormData?.clientId || ''}
          onChange={handleUpdateOrderFormDataChange('clientId')}
          error={updateOrderFormErrors.clientId}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.TYPE)}
          disabled
          enumObject={OrderTypeEnum}
          value={updateOrderFormData?.type || ''}
          onChange={() => {}}
          error={updateOrderFormErrors.type}
        />
        {updateOrderFormData?.type === OrderTypeEnum.SERVICE && <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS)}
          enumObject={OrderStatusEnum}
          value={updateOrderFormData?.status || ''}
          onChange={handleUpdateOrderFormDataChange('status')}
          error={updateOrderFormErrors.status}
        />}
        <InputField
          label={translate(locale, TranslationKeysEnum.PRICE)}
          disabled
          maxLength={18}
          allowNumbersOnly
          currency
          value={updateOrderPrice}
          onChange={() => {}}
        />
        <InputField
          label={translate(locale, TranslationKeysEnum.IMEI)}
          labelButtonIcon={{function: () => window.open('https://www.gov.br/anatel/pt-br/assuntos/celular-legal/consulte-sua-situacao', '_blank'), iconPath: "/images/searchIcon.png"}}
          value={updateOrderFormData?.IMEI || ''}
          onChange={handleUpdateOrderFormDataChange('IMEI')}
          error={updateOrderFormErrors.IMEI}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD)}
          enumObject={PaymentMethodEnum}
          value={updateOrderFormData?.paymentMethod || ''}
          onChange={handleUpdateOrderFormDataChange('paymentMethod', originalDataObject)}
          error={updateOrderFormErrors.paymentMethod}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.PAYMENT_STATUS)}
          enumObject={PaymentStatusEnum}
          value={updateOrderFormData?.paymentStatus || ''}
          onChange={handleUpdateOrderFormDataChange('paymentStatus')}
          error={updateOrderFormErrors.paymentStatus}
        />
        {updateOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS && (
          <InputField
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAY_DATE)}
            type="date"
            value={updateOrderFormData?.payDate || ''}
            onChange={(value) => handleUpdateOrderFormDataChange('payDate')(value)}
            error={updateOrderFormErrors.payDate}
          />
        )}
      </GridContentWrapper>
      { updateOrderFormData?.paymentMethod === PaymentMethodEnum.INSTALLMENTS && <WrapperWithMarginTop><Separator size='equal'/></WrapperWithMarginTop>}
      { updateOrderFormData?.paymentMethod === PaymentMethodEnum.INSTALLMENTS && <GridContentWrapper columnQuantity={isMobile ? 2 : 4}>
        <InputField
          disabled={updateOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.FIRST_DUE_DATE)}
          type="date"
          value={updateOrderFormData?.firstDueDate || ''}
          onChange={(value) => handleUpdateOrderFormDataChange('firstDueDate')(value)}
          error={updateOrderFormErrors.firstDueDate}
        />
        <InputField
          disabled={updateOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.DUE_DATE)}
          allowNumbersOnly
          maxLength={2}
          value={updateOrderFormData?.dueDate || ''}
          onChange={(value) => handleUpdateOrderFormDataChange('dueDate')(Number(value))}
          error={updateOrderFormErrors.dueDate}
        />
        <InputField
          disabled={updateOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.NUMBER_OF_INSTALLMENTS)}
          allowNumbersOnly
          maxLength={2}
          value={updateOrderFormData?.numberOfInstallments || ''}
          onChange={(value) =>
            handleUpdateOrderFormDataChange('numberOfInstallments')(Number(value))
          }
          error={updateOrderFormErrors.numberOfInstallments}
        />
        <InputField
          disabled={updateOrderFormData?.paymentMethod !== PaymentMethodEnum.INSTALLMENTS}
          label={translate(locale, TranslationKeysEnum.INTEREST)}
          isFloatNumber
          maxLength={5}
          endSymbol='%'
          value={updateOrderFormData?.interest || ''}
          onChange={(value) =>
            handleUpdateOrderFormDataChange('interest')(Number(value))
          }
          error={updateOrderFormErrors.interest}
        />
        <SelectField
          label={translate(locale, TranslationKeysEnum.INSTALLMENT_SIMULATION)}
          options={simulateOnUpdateOptions}
          value={simulateOnUpdateOptions[0]?.value || ''}
          onChange={() => {}}
        />
        <InputField
          label={translate(locale, TranslationKeysEnum.AMOUNT_PAID)}
          allowNumbersOnly
          currency
          value={updateOrderFormData?.amountPaid || 0}
          onChange={(value) => handleUpdateOrderFormDataChange('amountPaid')(Number(value))}
          error={updateOrderFormErrors.amountPaid}
        />
      </GridContentWrapper>}
      { updateOrderFormData?.paymentMethod === PaymentMethodEnum.INSTALLMENTS && <WrapperWithMarginTop><Separator size='equal'/></WrapperWithMarginTop>}
      <InputField
          label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
          isTextArea
          value={updateOrderFormData?.description || ''}
          onChange={handleUpdateOrderFormDataChange('description')}
          error={updateOrderFormErrors.description}
        />
      <RowList
        productModalContents={
          {
            product: {addModalContent: returnCreateProductContentModal, editModalContent: returnProductEditContentModal, columnMapping: companyData?.hasCost ? productsColumnMapping : productsWithoutCostColumnMapping},
            service: {addModalContent: returnCreateProductTypeServiceContentModal, editModalContent: returnProductTypeServiceEditContentModal, columnMapping: companyData?.hasCost ? productsTypeServiceColumnMapping : productsTypeServiceWithoutCostColumnMapping}
          }
        }
        companyData={companyData}
        orderType={updateOrderFormData?.type}
        orderItemsData={updateOrderItemsFormData}
        orderFormErrors={updateOrderItemsFormErrors}
        handleOrderItemsFormDataChange={handleUpdateOrderItemsChange}
        removeOrderItem={removeUpdateOrderItem}
        addOrderItem={addUpdateOrderItem}
      />
      <CustomButton
        text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
        size="max"
        variant="primary"
        onClick={() => handleUpdateOrderSubmit(originalDataObject, closeModal)}
      />
    </FormContainer>
  );
};

const handleDeleteOrderSubmit = async (originalDataObject: Partial<IOrder>, closeModal: () => void) => {
  try {
    if (!!originalDataObject?.id) {

      await deleteOrder(originalDataObject?.id)

      toast.success(translate(locale, TranslationKeysEnum.ORDER_DELETE_SUCCESS))
    }

    loadCompanyData()
    closeModal();

  } catch (err) {}
}

const returnOrderDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
  const originalDataObject: Partial<IOrder> = revertSingleRow(locale, (data || []), ordersColumnMapping);

  return (
    <FormContainer
      title={`${translate(locale, TranslationKeysEnum.ORDER)} ${translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER)} ${(originalDataObject?.number || '').toString()}`}
      isModal
      hasContentFade
      closeModal={closeModal}
    >
      <CustomButton
        text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
        size="max"
        variant="primary"
        onClick={() => handleDeleteOrderSubmit(originalDataObject, closeModal)}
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

  const returnCreateSupplierContentModal = (closeModal: () => void) => {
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

  const returnSupplierEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<ISupplier> = data ? revertSingleRow(locale, data, suppliersColumnMapping) : {};

    if (!updateSupplierFormData) {
      setUpdateSupplierFormData({
        name: originalDataObject?.name || undefined,
        CNPJ: originalDataObject?.CNPJ || undefined,
        CEP: originalDataObject?.CEP || undefined,
        email: originalDataObject?.email || undefined,
        phone: originalDataObject?.phone || undefined,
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

  const returnSupplierDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<ISupplier> = data ? revertSingleRow(locale, data, suppliersColumnMapping): {};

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
    translate(locale, TranslationKeysEnum.PRODUCT_BARCODE),
    translate(locale, TranslationKeysEnum.DESCRIPTION),
    translate(locale, TranslationKeysEnum.SUPPLIER_NAME),
    translate(locale, TranslationKeysEnum.CONDITION),
    translate(locale, TranslationKeysEnum.COST),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.QUANTITY),
    translate(locale, TranslationKeysEnum.WARRANTY_DAYS),
    translate(locale, TranslationKeysEnum.LOCALIZATION),
  ];

  const productsColumnMapping = {
    row1: 'cEAN',
    row2: 'description',
    row3: 'supplierName',
    row4: 'condition',
    row5: 'cost',
    row6: 'price',
    row7: 'quantity',
    row8: 'warrantyDays',
    row9: 'localization',
    storage1: 'id',
    storage2: 'NCM',
    storage3: 'supplierId',
  };

  const productsWithoutCostTableColumns = [
    translate(locale, TranslationKeysEnum.PRODUCT_BARCODE),
    translate(locale, TranslationKeysEnum.DESCRIPTION),
    translate(locale, TranslationKeysEnum.SUPPLIER_NAME),
    translate(locale, TranslationKeysEnum.CONDITION),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.QUANTITY),
    translate(locale, TranslationKeysEnum.WARRANTY_DAYS),
    translate(locale, TranslationKeysEnum.LOCALIZATION),
  ];

  const productsWithoutCostColumnMapping = {
    row1: 'cEAN',
    row2: 'description',
    row3: 'supplierName',
    row4: 'condition',
    row5: 'price',
    row6: 'quantity',
    row7: 'warrantyDays',
    row8: 'localization',
    storage1: 'id',
    storage2: 'NCM',
    storage3: 'supplierId',
    storage4: 'cost',
  };

  const productsCurrencyConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.PRICE),
    },
    {
      columnName: translate(locale, TranslationKeysEnum.COST),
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

  const productsTableData = generateTableData(locale, companyDataOnlyProducts, companyData?.hasCost ? productsColumnMapping : productsWithoutCostColumnMapping)

  const handleCreateProductFormDataChange = 
  (field: keyof CreateProductValidatorData) => 
  (value: string | number | undefined) => {
    setCreateProductFormData((prevData) => ({
      ...prevData,
      [field]: value === "" ? undefined : value,
    }));

    setCreateProductFormErrors((prevErrors) => ({
      ...prevErrors,
      [field]: undefined,
    }));
  }

  const handleCreateProductSubmit = async (closeModal: () => void) => {
    try {
      CreateProductValidator.parse(createProductFormData)

      const entity: ICreateProduct = {
        cEAN: createProductFormData?.cEAN,
        NCM: createProductFormData?.NCM,
        type: ProductTypeEnum.PRODUCT,
        condition: createProductFormData?.condition,
        description: createProductFormData?.description,
        price: createProductFormData?.price,
        cost: createProductFormData?.cost,
        quantity: createProductFormData?.quantity,
        warrantyDays: createProductFormData?.warrantyDays,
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
    
  const suppliersOptions = generateOptionsDataWithLabel(companyData?.suppliers || [], 'name', 'id', ['CNPJ'])

  const returnCreateProductContentModal = (closeModal: () => void) => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.PRODUCT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateProductFormData(createProductResetObject); setCreateProductFormErrors({});}}
      > 
        <InputField  
          label={translate(locale, TranslationKeysEnum.PRODUCT_BARCODE)}
          allowNumbersOnly
          maxLength={14}
          value={createProductFormData?.cEAN || ''}
          onChange={handleCreateProductFormDataChange('cEAN')}
          error={createProductFormErrors.cEAN}
        />
        <GridContentWrapper columnQuantity={2}>
          {!!company?.withNfe && <InputField  
            label={translate(locale, TranslationKeysEnum.MERCOSUL_COMMON_NOMENCLATURE)}
            allowNumbersOnly
            maxLength={8}
            value={createProductFormData?.NCM || ''}
            onChange={handleCreateProductFormDataChange('NCM')}
            error={createProductFormErrors.NCM}
          />}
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
          {companyData?.hasCost && 
            <InputField  
            label={translate(locale, TranslationKeysEnum.COST)}
            maxLength={18}
            allowNumbersOnly
            currency
            value={createProductFormData?.cost || ''}
            onChange={value => handleCreateProductFormDataChange('cost')(Number(value))}
            error={createProductFormErrors.cost}
          />
          }
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency
            value={createProductFormData?.price || ''}
            onChange={value => handleCreateProductFormDataChange('price')(Number(value))}
            error={createProductFormErrors.price}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.STOCK_QUANTITY)}
            allowNumbersOnly
            value={createProductFormData?.quantity || 0}
            onChange={value => handleCreateProductFormDataChange('quantity')(Number(value))}
            error={createProductFormErrors.quantity}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.WARRANTY_DAYS)}
            allowNumbersOnly
            value={createProductFormData?.warrantyDays || ''}
            onChange={value => handleCreateProductFormDataChange('warrantyDays')(Number(value))}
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

  const handleUpdateProductFormDataChange = 
  (field: keyof UpdateProductValidatorData) => 
  (value: string | number | undefined) => {
    setUpdateProductFormData((prevData) => {
      const updatedValue = field !== 'cEAN' ? (value === "" ? undefined : value) : value;

      return {
        ...prevData,
        [field]: updatedValue,
      };
    });

    setUpdateProductFormErrors((prevErrors) => ({
      ...prevErrors,
      [field]: undefined,
    }));
  };


  const handleUpdateProductSubmit = async (originalDataObject: Partial<IProduct>, closeModal: () => void) => {
    try {
      UpdateProductValidator.parse(updateProductFormData)

      if (originalDataObject?.id && updateProductFormData) {
        const entity: IUpdateProduct = {
          cEAN: updateProductFormData?.cEAN !== originalDataObject.cEAN ? updateProductFormData?.cEAN : undefined,
          NCM: updateProductFormData?.NCM !== originalDataObject.NCM ? updateProductFormData?.NCM : undefined,
          condition: updateProductFormData?.condition !== originalDataObject.condition ? updateProductFormData?.condition : undefined,
          description: updateProductFormData?.description !== originalDataObject.description ? updateProductFormData?.description : undefined,
          price: updateProductFormData?.price !== originalDataObject.price ? updateProductFormData?.price : undefined,
          cost: (updateProductFormData?.cost !== originalDataObject.cost && companyData?.hasCost) ? updateProductFormData?.cost : undefined,
          quantity: updateProductFormData?.quantity !== originalDataObject.quantity ? updateProductFormData?.quantity : undefined,
          warrantyDays: updateProductFormData?.warrantyDays !== originalDataObject.warrantyDays ? updateProductFormData?.warrantyDays : undefined,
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

  const returnProductEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IProduct> = data ? revertSingleRow(locale, data, companyData?.hasCost ? productsColumnMapping : productsWithoutCostColumnMapping) : {};

    if (!updateProductFormData) {
      setUpdateProductFormData({
        cEAN: originalDataObject?.cEAN || undefined,
        NCM: originalDataObject?.NCM || undefined,
        condition: originalDataObject?.condition || undefined,
        description: originalDataObject?.description || undefined,
        price: originalDataObject?.price || undefined,
        cost: originalDataObject?.cost || undefined,
        quantity: originalDataObject?.quantity || undefined,
        warrantyDays: originalDataObject?.warrantyDays || undefined,
        localization: originalDataObject?.localization || undefined,
        supplierId: originalDataObject?.supplierId || undefined,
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
        <InputField  
          label={translate(locale, TranslationKeysEnum.PRODUCT_BARCODE)}
          allowNumbersOnly
          maxLength={14}
          value={updateProductFormData?.cEAN || ''}
          onChange={handleUpdateProductFormDataChange('cEAN')}
          error={updateProductFormErrors.cEAN}
        />
        <GridContentWrapper columnQuantity={2}>
          {!!company?.withNfe && <InputField  
            label={translate(locale, TranslationKeysEnum.MERCOSUL_COMMON_NOMENCLATURE)}
            allowNumbersOnly
            maxLength={8}
            value={updateProductFormData?.NCM || ''}
            onChange={handleUpdateProductFormDataChange('NCM')}
            error={updateProductFormErrors.NCM}
          />}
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
          {companyData?.hasCost && 
            <InputField  
              label={translate(locale, TranslationKeysEnum.COST)}
              maxLength={18}
              allowNumbersOnly
              currency
              value={updateProductFormData?.cost || ''}
              onChange={value => handleUpdateProductFormDataChange('cost')(Number(value))}
              error={updateProductFormErrors.cost}
            />
          }
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency
            value={updateProductFormData?.price || ''}
            onChange={value => handleUpdateProductFormDataChange('price')(Number(value))}
            error={updateProductFormErrors.price}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.STOCK_QUANTITY)}
            allowNumbersOnly
            value={updateProductFormData?.quantity || 0}
            onChange={value => handleUpdateProductFormDataChange('quantity')(Number(value))}
            error={updateProductFormErrors.quantity}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.WARRANTY_DAYS)}
            allowNumbersOnly
            value={updateProductFormData?.warrantyDays || ''}
            onChange={value => handleUpdateProductFormDataChange('warrantyDays')(Number(value))}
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

  const returnProductDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IProduct> = data ? revertSingleRow(locale, data, companyData?.hasCost ? productsColumnMapping : productsWithoutCostColumnMapping) : {};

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
    translate(locale, TranslationKeysEnum.COST),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.WARRANTY_DAYS),
  ];

  const productsTypeServiceColumnMapping = {
    row1: 'id',
    row2: 'description',
    row3: 'cost',
    row4: 'price',
    row5: 'warrantyDays',
  };

  const productsTypeServiceWithoutCostTableColumns = [
    translate(locale, TranslationKeysEnum.ID),
    translate(locale, TranslationKeysEnum.DESCRIPTION),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.WARRANTY_DAYS),
  ];

  const productsTypeServiceWithoutCostColumnMapping = {
    row1: 'id',
    row2: 'description',
    row3: 'price',
    row4: 'warrantyDays',
    storage1: 'cost',
  };

  const productsTypeServiceCurrencyConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.PRICE),
    },
    {
      columnName: translate(locale, TranslationKeysEnum.COST),
    }
  ]

  const companyDataOnlyProductsTypeService = !!companyData ? companyData?.products?.filter(product => (product.type === ProductTypeEnum.SERVICE)) : []

  const productsTypeServiceTableData = generateTableData(locale, companyDataOnlyProductsTypeService, companyData?.hasCost ? productsTypeServiceColumnMapping : productsTypeServiceWithoutCostColumnMapping)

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
        warrantyDays: createProductFormData?.warrantyDays,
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

  const returnCreateProductTypeServiceContentModal = (closeModal: () => void) => {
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
          {companyData?.hasCost && 
            <InputField  
              label={translate(locale, TranslationKeysEnum.COST)}
              maxLength={18}
              allowNumbersOnly
              currency
              value={createProductFormData?.cost || ''}
              onChange={value => handleCreateProductTypeServiceFormDataChange('cost')(Number(value))}
              error={createProductFormErrors.cost}
            />
          }
          <InputField  
            label={translate(locale, TranslationKeysEnum.WARRANTY_DAYS)}
            allowNumbersOnly
            value={createProductFormData?.warrantyDays || ''}
            onChange={value => handleCreateProductTypeServiceFormDataChange('warrantyDays')(Number(value))}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency
            value={createProductFormData?.price || ''}
            onChange={value => handleCreateProductTypeServiceFormDataChange('price')(Number(value))}
            error={createProductFormErrors.price}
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
          warrantyDays: updateProductFormData?.warrantyDays !== originalDataObject.warrantyDays ? updateProductFormData?.warrantyDays : undefined,
          cost: (updateProductFormData?.cost !== originalDataObject.cost && companyData?.hasCost) ? updateProductFormData?.cost : undefined,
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

  const returnProductTypeServiceEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IProduct> = data ? revertSingleRow(locale, data, companyData?.hasCost ? productsTypeServiceColumnMapping : productsTypeServiceWithoutCostColumnMapping) : {};

    if (!updateProductFormData) {
      setUpdateProductFormData({
        description: originalDataObject?.description || undefined,
        price: originalDataObject?.price || undefined,
        warrantyDays: originalDataObject?.warrantyDays || undefined,
        cost: originalDataObject?.cost || undefined,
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
          {companyData?.hasCost &&          
            <InputField  
              label={translate(locale, TranslationKeysEnum.COST)}
              maxLength={18}
              allowNumbersOnly
              currency
              value={updateProductFormData?.cost || ''}
              onChange={value => handleUpdateProductTypeServiceFormDataChange('cost')(Number(value))}
              error={updateProductFormErrors.cost}
            />
          }
          <InputField  
            label={translate(locale, TranslationKeysEnum.WARRANTY_DAYS)}
            allowNumbersOnly
            value={updateProductFormData?.warrantyDays || ''}
            onChange={value => handleUpdateProductTypeServiceFormDataChange('warrantyDays')(Number(value))}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.PRICE)}
            maxLength={18}
            allowNumbersOnly
            currency
            value={updateProductFormData?.price || ''}
            onChange={value => handleUpdateProductTypeServiceFormDataChange('price')(Number(value))}
            error={updateProductFormErrors.price}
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

  const returnProductTypeServiceDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IProduct> = data ? revertSingleRow(locale, data, companyData?.hasCost ? productsTypeServiceColumnMapping : productsTypeServiceWithoutCostColumnMapping) : {};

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
    translate(locale, TranslationKeysEnum.ID),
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

  const handleClientCPFDocumentChange = (() => {
    return async (value: string) => {
      const sanitizedValue = value.replace(/\D/g, '');
      handleCreateClientFormDataChange('CPF')(sanitizedValue);

      if (sanitizedValue.length === 11 && !searchingCPF) {
        setSearchingCPF(true)

        fetchClientDataByCPF(sanitizedValue)
          .then((response) => {
            setCreateClientFormData((prevData) => ({...prevData,name: response.name}));
          })
          .catch(() => {})
          .finally(() => {
            setSearchingCPF(false)
          });
      }
    };
  })();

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

  const returnCreateEmployeeContentModal = (closeModal: () => void) => {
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
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
            type='text'
            value={createEmployeeFormData?.name || ''}
            onChange={handleCreateEmployeeFormDataChange('name')}
            error={createEmployeeFormErrors.name}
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

  const returnEmployeeEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IEmployee> = data ? revertSingleRow(locale, data, employeesColumnMapping) : {};

    if (!updateEmployeeFormData) {
      setUpdateEmployeeFormData({
        name: originalDataObject?.name || undefined,
        CPF: originalDataObject?.CPF || undefined,
        role: originalDataObject?.role || undefined,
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
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
            type='text'
            value={updateEmployeeFormData?.name || ''}
            onChange={handleUpdateEmployeeFormDataChange('name')}
            error={updateEmployeeFormErrors.name}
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

  const returnEmployeeDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IEmployee> = data ? revertSingleRow(locale, data, employeesColumnMapping) : {};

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
  }

  return (
    <ContentArea>
      <DashboardTitle>{translate(locale, TranslationKeysEnum.ATTENDANT_PANEL)}</DashboardTitle>
      <ButtonCards cards={buttonCardsData}/>
      <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_CLIENTS)} 
        columns={clientsTableColumns} 
        data={clientsTableData}
        hasTranslation
        colorConfig={clientColorConfig}
        maskConfig={clientsMaskConfig}
        sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
        collapseItemsQuantity={2}
        customIconPath='/images/whatsappIcon.png'
        disableCustomModalContentFunction={disableClientsCustomModalContentFunction}
        customModalContent={returnClientWhatsappMessageContentModal}
        editModalContent={returnClientEditContentModal}
        addRowContent={returnCreateClientContentModal}
        deleteModalContent={returnClientDeleteContentModal}
        showTable={tableVisibility.clients}
      />
      <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_ORDERS)} 
        columns={ordersTableColumns} 
        data={ordersTableData}
        colorConfig={ordersColorConfig}
        hasTranslation
        maskConfig={ordersMaskConfig}
        currencyConfig={ordersCurrencyConfig}
        sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER)}
        collapseItemsQuantity={5}
        disableCustomModalContentFunction={disableOrdersCustomModalContentFunction}
        customIconPath={'/images/technicalReportIcon.png'}
        customModalContent={returnOrderReportContentModal}
        addRowContent={returnCreateOrderContentModal}
        editModalContent={returnOrderEditContentModal}
        deleteModalContent={returnOrderDeleteContentModal}
        showTable={tableVisibility.orders}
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
        columns={companyData?.hasCost ? productsTableColumns : productsWithoutCostTableColumns} 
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
        columns={companyData?.hasCost ? productsTypeServiceTableColumns : productsTypeServiceWithoutCostTableColumns} 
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
      {companyData && <PrintOrderButton companyData={companyData} externalOrderId={orderIdToPrint} resetExternalOrderId={() => setOrderIdToPrint(undefined)}/>}
    </ContentArea>
  )
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',

  '@media (max-width: 1300px)': {
    marginRight: '$xxxl',
  },
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xxl',

  '@lg': {
    fontSize: '$xl',
  },
})

const WrapperWithMarginTop = styled('div', {
  display: 'flex',
  width: '100%',
  marginTop: '$xxl'
})

const LoadingWrapperWithMarginTop = styled('div', {
  alignSelf: 'flex-end',
  marginBottom: '$md'
})

const TextWarning = styled('h3', {
  display: 'flex',
  fontWeight: 'bold',
  fontSize: '$xl',
  fontFamily: '$primary',
  color: '$tableRed',
  width: '100%',
  marginTop: '$xl',
  justifyContent: 'center',
})

export default AttendantDashboardContent


