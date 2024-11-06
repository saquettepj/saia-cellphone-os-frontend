import React, { useEffect, useState } from 'react'
import Sidebar from '../Sidebar'
import CustomTable from '../CustomTable'
import InfoCards from '../InfoCards'
import TopBar from '../TopBar'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { generateTableData } from '@/utils/generateTableData'
import { getCompany } from '@/http/routes/company.routes'
import { ICompany } from '@/interfaces/ICompany'

interface ADMDashboardProps {}

const ADMDashboard: React.FC<ADMDashboardProps> = () => {
  const [companiesData, setCompaniesData] = useState<ICompany[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  useEffect(() => {
    getCompany()
      .then((response) => setCompaniesData(response.companies))
      .catch(() => {});
  }, []);

const sidebarItems = [
  { icon: '/images/dashIcon.png', label: translate(TranslationKeysEnum.SIDEBAR_DASHBOARD), isActive: true, onClick: () => console.log('Dashboard clicked') },
  { icon: '/images/graphIcon.png', label: translate(TranslationKeysEnum.SIDEBAR_GRAPHICS), onClick: () => console.log('Graphics clicked') },
  { icon: '/images/tokenIcon.png', label: translate(TranslationKeysEnum.SIDEBAR_TOKENS), onClick: () => console.log('Tokens clicked') },
  { icon: '/images/settingsIcon.png', label: translate(TranslationKeysEnum.SIDEBAR_SETTINGS), onClick: () => console.log('Settings clicked') },
  { icon: '/images/logoutIcon.png', label: translate(TranslationKeysEnum.SIDEBAR_LOGOUT), onClick: () => console.log('Logout clicked') },
]

const infoCardsData = [
  { title: translate(TranslationKeysEnum.TOTAL_COMPANY_TITLE), value: '12', icon: '/images/infoIconPerson.png' },
  { title: translate(TranslationKeysEnum.TOTAL_PRODUCT_TITLE), value: '43', icon: '/images/infoIconBox.png' },
  { title: translate(TranslationKeysEnum.TOTAL_ORDER_TITLE), value: '54', icon: '/images/infoIconGraph.png' },
  { title: translate(TranslationKeysEnum.TOTAL_NFE_TITLE), value: '45', icon: '/images/infoIconHistory.png' },
]

const companiesTableColumns = [
  translate(TranslationKeysEnum.COMPANY_NAME),
  translate(TranslationKeysEnum.COMPANY_CNPJ),
  translate(TranslationKeysEnum.COMPANY_ID),
  translate(TranslationKeysEnum.COMPANY_CREATION_DATE),
  translate(TranslationKeysEnum.COMPANY_EMAIL),
  translate(TranslationKeysEnum.EMAIL_VERIFIED),
  translate(TranslationKeysEnum.COMPANY_ORDERS),
];

const companiesColumnMapping = {
  row1: 'name',
  row2: 'CNPJ',
  row3: 'id',
  row4: 'createdAt',
  row5: 'email',
  row6: 'emailChecked',
  row7: 'orders',
}

const handleCompaniesRowClick = (rowData: { [key: string]: any }) => {
  setSelectedCompanyId(rowData.row3 === selectedCompanyId ? null : rowData.row3);
};

const companiesColorConfig = [
  {
    columnName: translate(TranslationKeysEnum.EMAIL_VERIFIED),
    colors: { green: translate(TranslationKeysEnum.TRUE_LABEL), red: translate(TranslationKeysEnum.FALSE_LABEL) }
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

  return (
    <ADMDashboardWrapper>
      <Sidebar items={sidebarItems} />
      <MainWrapper>
        <TopBar />
        <ContentArea>
          <DashboardTitle>{translate(TranslationKeysEnum.DASHBOARD_TITLE)}</DashboardTitle>
          <InfoCards cards={infoCardsData} />
          <CustomTable title={translate(TranslationKeysEnum.TABLE_TITLE_COMPANIES)} columns={companiesTableColumns} data={companiesTableData} colorConfig={companiesColorConfig} onRowClick={handleCompaniesRowClick}/>
          <CustomTable title={translate(TranslationKeysEnum.TABLE_TITLE_ORDERS)} columns={ordersTableColumns} data={ordersTableData} colorConfig={ordersColorConfig} hiddenWithNoData/>
        </ContentArea>
      </MainWrapper>
    </ADMDashboardWrapper>
  )
}

const ADMDashboardWrapper = styled('div', {
  backgroundColor: '$background',
  width: '100%',
  height: '100%',
  fontFamily: '$primary',
  overflow: 'hidden',
  display: 'flex',
  gap: '$lg',
})

const MainWrapper = styled('main', {
  backgroundColor: '$subtleBackground',
  display: 'flex',
  width: '83%',
  flexDirection: 'column',
  margin: '0 auto',
  padding: '0 1px',
})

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
