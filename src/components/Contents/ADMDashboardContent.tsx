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

  const [updateCompaniesFormData, setUpdateCompaniesFormData] = useState<SuperUpdateCompanyValidatorData>()
  const [updateCompaniesFormErrors, setUpdateCompaniesFormErrors] = useState<{ [key in keyof SuperUpdateCompanyValidatorData]?: string }>({})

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
    translate(TranslationKeysEnum.COMPANY_NAME),
    translate(TranslationKeysEnum.COMPANY_CNPJ),
    translate(TranslationKeysEnum.COMPANY_ID),
    translate(TranslationKeysEnum.COMPANY_CREATION_DATE),
    translate(TranslationKeysEnum.COMPANY_EMAIL),
    translate(TranslationKeysEnum.COMPANY_ORDERS),
    translate(TranslationKeysEnum.EMAIL_VERIFIED),
    translate(TranslationKeysEnum.PAY_DATE),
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
      columnName: translate(TranslationKeysEnum.EMAIL_VERIFIED),
      colors: { green: translate(TranslationKeysEnum.TRUE_LABEL), red: translate(TranslationKeysEnum.FALSE_LABEL) }
    },
    {
      columnName: translate(TranslationKeysEnum.PAY_DATE),
      colors: { green: 'dateAfter', red: 'dateBefore' }
    },
  ]

  const companiesTableData = generateTableData(companiesData, companiesColumnMapping)

  const ordersTableColumns = [
    translate(TranslationKeysEnum.TABLE_COLUMN_NUMBER),
    translate(TranslationKeysEnum.TABLE_COLUMN_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_TYPE),
    translate(TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(TranslationKeysEnum.TABLE_COLUMN_ITEMS),
    translate(TranslationKeysEnum.TABLE_COLUMN_STATUS),
    translate(TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
  ]

  const ordersColumnMapping = {
    row1: 'number',
    row2: 'id',
    row3: 'type',
    row4: 'clientId',
    row5: 'orderItems',
    row6: 'status',
    row7: 'paymentMethod'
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
    translate(TranslationKeysEnum.TABLE_COLUMN_ID),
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

  const handleCompaniesFormDataChange = (field: keyof SuperUpdateCompanyValidatorData) => (value: string | boolean) => {
    setUpdateCompaniesFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompaniesFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanySubmit = async (originalDataObject: Partial<ICompany>, closeModal: () => void) => {
    try {
      SuperUpdateCompanyValidator.parse(updateCompaniesFormData)

      if (originalDataObject?.id && updateCompaniesFormData) {
        const entity: Partial<IUpdateCompany> = {
          name: updateCompaniesFormData.name !== originalDataObject.name ? updateCompaniesFormData.name : undefined,
          CNPJ: updateCompaniesFormData.CNPJ !== originalDataObject.CNPJ ? updateCompaniesFormData.CNPJ : undefined,
          email: updateCompaniesFormData.email !== originalDataObject.email ? updateCompaniesFormData.email : undefined,
          emailChecked: updateCompaniesFormData.emailChecked !== originalDataObject.emailChecked ? updateCompaniesFormData.emailChecked : undefined,
          payDate: updateCompaniesFormData.payDate !== originalDataObject.payDate ? toBackendDateISO(updateCompaniesFormData?.payDate) : undefined,
        }

        await superUpdateCompany(originalDataObject?.id, entity)
      }

      toast.success(translate(TranslationKeysEnum.COMPANY_UPDATE_SUCCESS))

      loadCompaniesData()
      setUpdateCompaniesFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<SuperUpdateCompanyValidatorData>(err, setUpdateCompaniesFormErrors)
    }
  }

  const returnCompaniesEditContentModal = (data: { [key: string]: any }, closeModal: () => void) => {
    const originalDataObject: Partial<ICompany> = revertSingleRow(data, companiesColumnMapping);

    if (!updateCompaniesFormData) {
      setUpdateCompaniesFormData({
        CNPJ: originalDataObject.CNPJ || '',
        email: originalDataObject.email || '',
        name: originalDataObject.name || '',
        emailChecked: !!originalDataObject.emailChecked,
        payDate: formatDateToVisualizeOnInputs(originalDataObject?.payDate),
      });
    }

    return (
      <FormContainer
        title='Edit Company'
        description='Edit company details'
        isModal
        closeModal={closeModal}
        resetDataFunction={() => setUpdateCompaniesFormData(undefined)}
      >
        <InputField  
          label={translate(TranslationKeysEnum.COMPANY_NAME)}
          type='text'
          value={updateCompaniesFormData?.name || ''}
          onChange={handleCompaniesFormDataChange('name')}
          error={updateCompaniesFormErrors.name}
        />
        <InputField  
          label={translate(TranslationKeysEnum.COMPANY_CNPJ)}
          placeholder="00.000.000/0000-00"
          type='text'
          allowNumbersOnly
          maxLength={14}
          value={updateCompaniesFormData?.CNPJ || ''}
          onChange={handleCompaniesFormDataChange('CNPJ')}
          error={updateCompaniesFormErrors.CNPJ}
        />
        <InputField  
          label={translate(TranslationKeysEnum.COMPANY_EMAIL)}
          type='email'
          value={updateCompaniesFormData?.email || ''}
          onChange={handleCompaniesFormDataChange('email')}
          error={updateCompaniesFormErrors.email}
        />
        <CheckboxWithLabel 
          label={translate(TranslationKeysEnum.EMAIL_VERIFIED)}
          checked={!!updateCompaniesFormData?.emailChecked}
          onChange={handleCompaniesFormDataChange('emailChecked')}
          marginTop='xxl'
          error={updateCompaniesFormErrors.emailChecked}
        />
        <InputField  
          label={translate(TranslationKeysEnum.PAY_DATE)}
          type='date'
          value={(updateCompaniesFormData?.payDate || '')}
          onChange={handleCompaniesFormDataChange('payDate')}
          error={updateCompaniesFormErrors.payDate}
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

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(TranslationKeysEnum.DASHBOARD_TITLE)}</DashboardTitle>
        <InfoCards cards={infoCardsData} />
        <CustomTable title={translate(TranslationKeysEnum.TABLE_TITLE_COMPANIES)} columns={companiesTableColumns} data={companiesTableData} colorConfig={companiesColorConfig} onRowClick={handleCompaniesRowClick} collapseItemsQuantity={5} editModalContent={returnCompaniesEditContentModal}/>
        <CustomTable title={translate(TranslationKeysEnum.TABLE_TITLE_ORDERS)} columns={ordersTableColumns} data={ordersTableData} colorConfig={ordersColorConfig} onRowClick={handleOrdersRowClick} collapseItemsQuantity={5} hiddenWithNoData />
        <CustomTable title={translate(TranslationKeysEnum.TABLE_TITLE_ITEMS)} columns={itemsTableColumns} data={itemsTableData} hiddenWithNoData/>
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  zIndex: 10,
  display: 'flex',
  flexDirection: 'column',
  margin: '$lg $md $lg $md',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',
})

export default ADMDashboard
