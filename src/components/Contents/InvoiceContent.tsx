import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { useLocale } from '../Contexts/LocaleContext'
import { getCompany } from '@/http/routes/company.routes'
import { useCompany } from '../Contexts/CompanyContext'
import CustomTable from '../CustomTable'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import CustomButton from '../CustomButton'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import { OrderStatusEnum, OrderTypeEnum, PaymentStatusEnum, RoleEnum, ServiceStatusEnum } from '@/i18n/enums/DataKeyEnum'
import { CreateNfceValidator, CreateNfceValidatorData } from '@/validators/CreateNfceValidator'
import { createNfce, ICreateNfce } from '@/http/routes/nfce.routes'
import { IOrder } from '@/interfaces/IOrder'
import { IClient } from '@/interfaces/IClient'
import { IEmployee } from '@/interfaces/IEmployee'
import { returnMask } from '@/utils/returnMask'
import { INfce } from '@/interfaces/INfce'
import CheckboxWithLabel from '../CheckboxWithLabel'
import NfceViewer from '../Specific/NfceViewer'

interface InvoiceContentProps {}

const InvoiceContent: React.FC<InvoiceContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale()

  const [isLoaded, setIsLoaded] = useState(false);
  const [isNfceLoaded, setIsNfceLoaded] = useState(true);
  const [companyData, setCompanyData] = useState<ICompany>();

  const resetNfceFormDataObject: CreateNfceValidatorData = {orderId: '', cEANDisabled: false}

  const [createNfceFormData, setCreateNfceFormData] = useState<CreateNfceValidatorData>(resetNfceFormDataObject)
  const [createNfceFormErrors, setCreateNfceFormErrors] = useState<{ [key in keyof CreateNfceValidatorData]?: string }>({})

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

  const handleOrderIdChange = (value: string) => {
    setCreateNfceFormData((prevData) => ({
      orderId: value,
      cEANDisabled: !!prevData?.cEANDisabled,
    }));
  
    setCreateNfceFormErrors((prevErrors) => ({
      ...prevErrors,
      orderId: undefined,
    }));
  };
  
  
  const handleCEANDisabledChange = (value: boolean | undefined) => {
    setCreateNfceFormData((prevData) => ({
      orderId: prevData?.orderId ? prevData?.orderId: '',
      cEANDisabled: value ?? false,
    }));
  
    setCreateNfceFormErrors((prevErrors) => ({
      ...prevErrors,
      cEANDisabled: undefined,
    }));
  };
  

  const handleCreateNfceSubmit = async (closeModal: () => void) => {
    setIsNfceLoaded(false)

    try {
      CreateNfceValidator.parse(createNfceFormData)

      if (!!createNfceFormData?.orderId) {
        const entity: ICreateNfce = {
          orderId: createNfceFormData?.orderId,
          cEANDisabled: createNfceFormData?.cEANDisabled
        }
        
        await createNfce(entity)
  
        toast.success(translate(locale, TranslationKeysEnum.NFCE_CREATED_SUCCESS))
  
        loadCompanyData()
        setCreateNfceFormData(resetNfceFormDataObject);
      }
    } catch (err) {
      handleZodErrors<CreateNfceValidatorData>(locale, err, setCreateNfceFormErrors)
    } finally { setIsNfceLoaded(true) }
  }

  // ################################ ORDERS ################################

  const activeOrders = (companyData?.orders || []).filter(order => (order.status !== OrderStatusEnum.CANCELED && order.type === OrderTypeEnum.SALE))
  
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
  
  const transformedOrders = (activeOrders || [])?.map(order =>
    transformOrder(order, (companyData?.clients || []), (companyData?.employees || []))
  );
  
  const ordersTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER),
    translate(locale, TranslationKeysEnum.CREATED_AT),
    translate(locale, TranslationKeysEnum.ATTENDANT_NAME),
    translate(locale, TranslationKeysEnum.PRICE),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
    translate(locale, TranslationKeysEnum.ITEMS),
    translate(locale, TranslationKeysEnum.CLIENT_CPF),
    translate(locale, TranslationKeysEnum.CLIENT_NAME),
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
    row6: 'employeeName',
    row3: 'price',
    row4: 'paymentMethod',
    row5: 'numberOfItems',
    row7: 'clientCPF',
    row8: 'clientName',
    storage1: 'id',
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

  
  const returnOrderNfceContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IOrder> = data ? revertSingleRow(locale, data, ordersColumnMapping) : {};
    let nfce: INfce | undefined
    
    if (originalDataObject.id && createNfceFormData?.orderId === resetNfceFormDataObject.orderId) {
      handleOrderIdChange(originalDataObject.id)
    }

    nfce = companyData?.orders?.find(order => order.id === originalDataObject.id)?.nfce

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.INVOICE)}
        isModal
        size={'sm'}
        closeModal={closeModal}
        resetDataFunction={() => setCreateNfceFormData(resetNfceFormDataObject)}
      > 
      {!isNfceLoaded ? <LoadingWrapper><Loading size='md'/></LoadingWrapper> : <>
        {!!nfce ? <NfceViewer nfce={nfce} orderId={originalDataObject.id || ''}/> : <>
          <InputField
            label={translate(locale, TranslationKeysEnum.ORDER_NUMBER)}
            disabled
            allowNumbersOnly
            value={originalDataObject.number ? originalDataObject.number.toString() : ''}
            onChange={() => {}}
          />
          <InputField
            label={translate(locale, TranslationKeysEnum.ID)}
            disabled
            value={createNfceFormData?.orderId || originalDataObject.id || ''}
            onChange={() => {}}
          />
          <CheckboxWithLabel 
            label={translate(locale, TranslationKeysEnum.DISABLE_BARCODE_FOR_INVALID_CODES)}
            align='start'
            clickableLabel
            checked={!!createNfceFormData?.cEANDisabled} 
            onChange={handleCEANDisabledChange}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.ISSUE)}
            size="max"
            variant="primary"
            onClick={() => handleCreateNfceSubmit(closeModal)}
          />
        </>}
      </>}
      </FormContainer>
    );
  }

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.SALES_INVOICE_PANEL)}</DashboardTitle>
        <CustomTable title={translate(locale, TranslationKeysEnum.SALES)} 
          columns={ordersTableColumns} 
          data={ordersTableData}
          colorConfig={ordersColorConfig}
          hasTranslation
          maskConfig={ordersMaskConfig}
          currencyConfig={ordersCurrencyConfig}
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER)}
          collapseItemsQuantity={5}
          customIconPath={'/images/showEyeIcon.png'}
          customModalContent={returnOrderNfceContentModal}
          showTable
        />
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',

  '@media (max-width: 768px)': {
    marginRight: '$xxxl',
  },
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

const LoadingWrapper = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  height: '300px'
})

export default InvoiceContent


