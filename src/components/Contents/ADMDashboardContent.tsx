import React, { useEffect, useState } from 'react'
import CustomTable from '../CustomTable'
import InfoCards from '../InfoCards'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { getCompany, IUpdateCompany, superUpdateCompany } from '@/http/routes/company.routes'
import { ICompany } from '@/interfaces/ICompany'
import Loading from '../Loading'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import { SuperUpdateCompanyValidator, SuperUpdateCompanyValidatorData } from '@/validators/SuperUpdateCompanyValidator'
import CheckboxWithLabel from '../CheckboxWithLabel'
import CustomButton from '../CustomButton'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import { formatDateToVisualizeOnInputs, toBackendDateISO } from '@/utils/formatDateToISO'
import { UpdateOrderValidator, UpdateOrderValidatorData } from '@/validators/UpdateOrderValidator'
import { IOrder } from '@/interfaces/IOrder'
import { IUpdateOrder, updateOrder } from '@/http/routes/order.routes'

interface CompanyStatistics {
  totalCompanies: number;
  totalProducts: number;
  totalOrders: number;
  totalNfes: number;
}

interface ADMDashboardProps {}

const ADMDashboard: React.FC<ADMDashboardProps> = () => {
  const [companiesData, setCompaniesData] = useState<ICompany[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const [updateCompanyFormData, setUpdateCompanyFormData] = useState<SuperUpdateCompanyValidatorData>()
  const [updateCompanyFormErrors, setUpdateCompanyFormErrors] = useState<{ [key in keyof SuperUpdateCompanyValidatorData]?: string }>({})
  const [updateOrderFormData, setUpdateOrderFormData] = useState<UpdateOrderValidatorData>()
  const [updateOrderFormErrors, setUpdateOrderFormErrors] = useState<{ [key in keyof UpdateOrderValidatorData]?: string }>({})

  const loadCompaniesData = async () => {
    setIsLoaded(false)
    getCompany().then((response) => setCompaniesData(response.companies)).catch(() => {})
    setIsLoaded(true)
  };

  useEffect(() => {
    loadCompaniesData()
  }, []);

  function calculateCompanyStatistics(companies: ICompany[]): CompanyStatistics {
    return companies.reduce(
      (acc, company) => {
        acc.totalCompanies += 1;
        acc.totalProducts += company.products?.length || 0;
        acc.totalOrders += company.orders?.length || 0;
        acc.totalNfes += company.Nfes?.length || 0;
        return acc;
      },
      {
        totalCompanies: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalNfes: 0,
      }
    );
  }

  const companiesStatistics = calculateCompanyStatistics(companiesData)

  const infoCardsData = [
    { title: translate(TranslationKeysEnum.TOTAL_COMPANY_TITLE), value: companiesStatistics.totalCompanies, icon: '/images/infoIconPerson.png' },
    { title: translate(TranslationKeysEnum.TOTAL_PRODUCT_TITLE), value: companiesStatistics.totalProducts, icon: '/images/infoIconBox.png' },
    { title: translate(TranslationKeysEnum.TOTAL_ORDER_TITLE), value: companiesStatistics.totalOrders, icon: '/images/infoIconGraph.png' },
    { title: translate(TranslationKeysEnum.TOTAL_NFE_TITLE), value: companiesStatistics.totalNfes, icon: '/images/infoIconHistory.png' },
  ]

  const companiesTableColumns = [
    translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_NAME),
    translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ),
    translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_CREATION_DATE),
    translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_EMAIL),
    translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_ORDERS),
    translate(TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED),
    translate(TranslationKeysEnum.TABLE_COLUMN_PAY_DATE),
  ];

  const companiesColumnMapping = {
    row1: 'name',
    row2: 'CNPJ',
    row3: 'id',
    row4: 'createdAt',
    row5: 'email',
    row6: 'orders',
    row7: 'emailChecked',
    row8: 'payDate'
  }

  const handleCompaniesRowClick = (rowData: { [key: string]: any }) => {
    setSelectedCompanyId(rowData.row3 === selectedCompanyId ? null : rowData.row3)
  };

  const companiesColorConfig = [
    {
      columnName: translate(TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED),
      colors: { green: translate(TranslationKeysEnum.TRUE_LABEL), red: translate(TranslationKeysEnum.FALSE_LABEL) }
    },
    {
      columnName: translate(TranslationKeysEnum.TABLE_COLUMN_PAY_DATE),
      colors: { green: 'dateAfter', red: 'dateBefore' }
    },
  ]

  const companiesTableData = generateTableData(companiesData, companiesColumnMapping)

  const ordersTableColumns = [
    translate(TranslationKeysEnum.TABLE_COLUMN_NUMBER),
    translate(TranslationKeysEnum.TABLE_COLUMN_ORDER_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_TYPE),
    translate(TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_ITEMS),
    translate(TranslationKeysEnum.TABLE_COLUMN_STATUS),
    translate(TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
  ]

  const ordersColumnMapping = {
    row1: 'number',
    row2: 'id',
    row3: 'type',
    row4: 'employeeId',
    row5: 'clientId',
    row6: 'orderItems',
    row7: 'status',
    row8: 'paymentMethod'
  }

  const handleOrdersRowClick = (rowData: { [key: string]: any }) => {
    setSelectedOrderId(rowData.row2 === selectedOrderId ? null : rowData.row2);
  };

  const ordersColorConfig = [
    {
      columnName: translate(TranslationKeysEnum.TABLE_COLUMN_STATUS),
      colors: { green: 'Yes', red: 'No' }
    },
    {
      columnName: translate(TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
      colors: { green: 'Credit Card', yellow: 'PayPal' }
    }
  ]

  const selectedCompany = companiesData.find(company => company.id === selectedCompanyId);
  const ordersData = selectedCompany ? selectedCompany.orders : [];

  const ordersTableData = generateTableData(ordersData, ordersColumnMapping)

  const itemsTableColumns = [
    translate(TranslationKeysEnum.TABLE_COLUMN_ORDER_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_PRODUCT_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_QUANTITY),
  ]

  const itemsColumnMapping = {
    row1: 'id',
    row2: 'productId',
    row3: 'quantity',
  }
  const selectedOrder = ordersData?.find(order => order.id === selectedOrderId)
  const itemsData = selectedOrder ? selectedOrder.orderItems : [];

  const itemsTableData = generateTableData(itemsData, itemsColumnMapping)

  const handleCompanyFormDataChange = (field: keyof SuperUpdateCompanyValidatorData) => (value: string | boolean) => {
    setUpdateCompanyFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanySubmit = async (originalDataObject: Partial<ICompany>, closeModal: () => void) => {
    try {
      SuperUpdateCompanyValidator.parse(updateCompanyFormData)

      if (originalDataObject?.id && updateCompanyFormData) {
        const entity: Partial<IUpdateCompany> = {
          name: updateCompanyFormData.name !== originalDataObject.name ? updateCompanyFormData.name : undefined,
          CNPJ: updateCompanyFormData.CNPJ !== originalDataObject.CNPJ ? updateCompanyFormData.CNPJ : undefined,
          email: updateCompanyFormData.email !== originalDataObject.email ? updateCompanyFormData.email : undefined,
          emailChecked: updateCompanyFormData.emailChecked !== originalDataObject.emailChecked ? updateCompanyFormData.emailChecked : undefined,
          payDate: updateCompanyFormData.payDate !== originalDataObject.payDate ? toBackendDateISO(updateCompanyFormData?.payDate) : undefined,
        }

        await superUpdateCompany(originalDataObject?.id, entity)

        toast.success(translate(TranslationKeysEnum.COMPANY_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateCompanyFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<SuperUpdateCompanyValidatorData>(err, setUpdateCompanyFormErrors)
    }
  }

  const returnCompanyEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<ICompany> = revertSingleRow(data, companiesColumnMapping);

    if (!updateCompanyFormData) {
      setUpdateCompanyFormData({
        CNPJ: originalDataObject.CNPJ,
        email: originalDataObject.email,
        name: originalDataObject.name,
        emailChecked: !!originalDataObject.emailChecked,
        payDate: formatDateToVisualizeOnInputs(originalDataObject?.payDate),
      });
    }

    return (
      <FormContainer
        title='Edit Company'
        description='Edit company details'
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateCompanyFormData(undefined); setUpdateCompanyFormErrors({})}}
      >
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_NAME)}
          type='text'
          value={updateCompanyFormData?.name || ''}
          onChange={handleCompanyFormDataChange('name')}
          error={updateCompanyFormErrors.name}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ)}
          placeholder="00.000.000/0000-00"
          type='text'
          allowNumbersOnly
          maxLength={14}
          value={updateCompanyFormData?.CNPJ || ''}
          onChange={handleCompanyFormDataChange('CNPJ')}
          error={updateCompanyFormErrors.CNPJ}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_COMPANY_EMAIL)}
          type='email'
          value={updateCompanyFormData?.email || ''}
          onChange={handleCompanyFormDataChange('email')}
          error={updateCompanyFormErrors.email}
        />
        <CheckboxWithLabel 
          label={translate(TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED)}
          checked={!!updateCompanyFormData?.emailChecked}
          onChange={handleCompanyFormDataChange('emailChecked')}
          marginTop='xxl'
          error={updateCompanyFormErrors.emailChecked}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_PAY_DATE)}
          type='date'
          value={(updateCompanyFormData?.payDate || '')}
          onChange={handleCompanyFormDataChange('payDate')}
          error={updateCompanyFormErrors.payDate}
        />
        
        <CustomButton
          text={translate(TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateCompanySubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleOrderFormDataChange = (field: keyof UpdateOrderValidatorData) => (value: string | boolean | number) => {
    setUpdateOrderFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateOrderFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateOrderSubmit = async (originalDataObject: Partial<IOrder>, closeModal: () => void) => {
    try {
      UpdateOrderValidator.parse(updateOrderFormData)

      if (originalDataObject?.id && selectedCompanyId && updateOrderFormData) {
        const entity: IUpdateOrder = {
          companyId: selectedCompanyId,
          number: updateOrderFormData.number !== originalDataObject.number ? updateOrderFormData.number : undefined,
          type: updateOrderFormData.type !== originalDataObject.type ? updateOrderFormData.type : undefined,
          employeeId: updateOrderFormData.employeeId !== originalDataObject.employeeId ? updateOrderFormData.employeeId : undefined,
          clientId: updateOrderFormData.clientId !== originalDataObject.clientId ? updateOrderFormData.clientId : undefined,
          status: updateOrderFormData.status !== originalDataObject.status ? updateOrderFormData.status : undefined,
          paymentMethod: updateOrderFormData.paymentMethod !== originalDataObject.paymentMethod ? updateOrderFormData?.paymentMethod : undefined,
        }

        await updateOrder(originalDataObject?.id, entity)

        toast.success(translate(TranslationKeysEnum.ORDER_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateOrderFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateOrderValidatorData>(err, setUpdateOrderFormErrors)
    }
  }

  const returnOrderEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<IOrder> = revertSingleRow(data, ordersColumnMapping);

    if (!updateOrderFormData) {
      setUpdateOrderFormData({
        number: originalDataObject.number,
        type: originalDataObject.type,
        employeeId: originalDataObject.employeeId,
        clientId: originalDataObject.clientId,
        status: originalDataObject.status,
        paymentMethod: originalDataObject.paymentMethod,
      });
    }

    return (
      <FormContainer
        title='Edit Order'
        description='Edit Order details'
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateOrderFormData(undefined); setUpdateOrderFormErrors({})}}
      >
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_NUMBER)}
          type='number'
          allowNumbersOnly
          value={updateOrderFormData?.number || 0}
          onChange={(value) => handleOrderFormDataChange('number')(Number(value))}
          error={updateOrderFormErrors.number}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_TYPE)}
          type='text'
          value={updateOrderFormData?.type || ''}
          onChange={handleOrderFormDataChange('type')}
          error={updateOrderFormErrors.type}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID)}
          type='text'
          value={updateOrderFormData?.employeeId || ''}
          onChange={handleOrderFormDataChange('employeeId')}
          error={updateOrderFormErrors.employeeId}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID)}
          type='text'
          value={updateOrderFormData?.clientId || ''}
          onChange={handleOrderFormDataChange('clientId')}
          error={updateOrderFormErrors.clientId}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_STATUS)}
          type='text'
          value={updateOrderFormData?.status || ''}
          onChange={handleOrderFormDataChange('status')}
          error={updateOrderFormErrors.status}
        />
        <InputField  
          label={translate(TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD)}
          type='text'
          value={(updateOrderFormData?.paymentMethod || '')}
          onChange={handleOrderFormDataChange('paymentMethod')}
          error={updateOrderFormErrors.paymentMethod}
        />
        
        <CustomButton
          text={translate(TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateOrderSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(TranslationKeysEnum.DASHBOARD_TITLE)}</DashboardTitle>
        <InfoCards cards={infoCardsData} />
        <CustomTable 
          title={translate(TranslationKeysEnum.TABLE_TITLE_COMPANIES)} 
          columns={companiesTableColumns} 
          data={companiesTableData}
          sortBy={translate(TranslationKeysEnum.TABLE_COLUMN_PAY_DATE)}
          colorConfig={companiesColorConfig} 
          onRowClick={handleCompaniesRowClick} 
          collapseItemsQuantity={3} 
          editModalContent={returnCompanyEditContentModal}
        />
        <CustomTable title={translate(TranslationKeysEnum.TABLE_TITLE_ORDERS)} 
          columns={ordersTableColumns} 
          data={ordersTableData}
          sortBy={translate(TranslationKeysEnum.TABLE_COLUMN_NUMBER)}
          colorConfig={ordersColorConfig} 
          onRowClick={handleOrdersRowClick} 
          collapseItemsQuantity={3}
          editModalContent={returnOrderEditContentModal}
          hiddenWithNoData 
        />
        <CustomTable 
          title={translate(TranslationKeysEnum.TABLE_TITLE_ITEMS)} 
          columns={itemsTableColumns}
          data={itemsTableData} 
          hiddenWithNoData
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

export default ADMDashboard
