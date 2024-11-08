import React, { useEffect, useState } from 'react'
import CustomTable from '../CustomTable'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { generateTableData } from '@/utils/generateTableData'
import { getCompany } from '@/http/routes/company.routes'
import { ICompany } from '@/interfaces/ICompany'
import Loading from '../Loading'

interface ADMTokenContentProps {}

const ADMTokenContent: React.FC<ADMTokenContentProps> = () => {
  const [tokensData, setTokensData] = useState<ICompany[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  

  useEffect(() => {
    getCompany()
      .then((response) => setTokensData([]))
      .catch(() => {});
    setIsLoaded(true);
  }, []);

  const tokensTableColumns = [
    translate(TranslationKeysEnum.TOKENS_COLUMN_CODE),
    translate(TranslationKeysEnum.TOKENS_COLUMN_ACTIVATED_AT),
    translate(TranslationKeysEnum.TOKENS_COLUMN_COMPANY_NAME),
    translate(TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID),
    translate(TranslationKeysEnum.TOKENS_COLUMN_STATUS),
  ];

  const tokensColumnMapping = {
    row1: 'code',
    row2: 'createdAt',
    row3: 'companyName',
    row4: 'companyId',
    row5: 'status',
  }

  const tokensTableData = generateTableData(tokensData, tokensColumnMapping)

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(TranslationKeysEnum.TOKENS_TITLE)}</DashboardTitle>
        <CustomTable columns={tokensTableColumns} data={tokensTableData} collapseItemsQuantity={5}/>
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

export default ADMTokenContent
