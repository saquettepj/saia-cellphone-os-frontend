import React, { useEffect, useState } from 'react'
import InfoCards from '../InfoCards'
import CustomTable from '../CustomTable'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { generateTableData } from '@/utils/generateTableData'
import { getCompany } from '@/http/routes/company.routes'
import { getAccessTokens } from '@/http/routes/accessToken.routes'
import { IAccessToken } from '@/interfaces/IAccessToken'
import Loading from '../Loading'

interface TokenStatistics {
  totalTokens: number;
  totalActivatedTokens: number;
  totalExpiredTokens: number;
  totalNotUsedTokens: number;
}

interface IEnhancedAccessToken extends IAccessToken {
  status: string;
  companyName: string;
}

interface ADMTokenContentProps {}

const ADMTokenContent: React.FC<ADMTokenContentProps> = () => {
  const [tokensData, setTokensData] = useState<IEnhancedAccessToken[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    Promise.all([getCompany(), getAccessTokens()])
      .then(([companyResponse, accessTokenResponse]) => {

        const referenceDate = new Date();
        referenceDate.setDate(referenceDate.getDate() - 7);

        const enhancedTokensData = accessTokenResponse.accessTokens.map((token) => {
          const company = companyResponse.companies.find((comp) => comp.id === token.companyId);
          const companyName = company ? company.name : 'Unknown';

          let status: string;
          if (!token.activatedAt) {
            status = translate(TranslationKeysEnum.TOKEN_STATUS_AVAILABLE);
          } else {
            const activationDate = new Date(token.activatedAt);
            status = activationDate < referenceDate ? translate(TranslationKeysEnum.TOKEN_STATUS_EXPIRED) : translate(TranslationKeysEnum.TOKEN_STATUS_USED);
          }

          return { ...token, companyName, status };
        });

        setTokensData(enhancedTokensData);
      })
      .catch(() => {})
      .finally(() => setIsLoaded(true));
  }, []);

  function calculateTokenStatistics(tokens: IAccessToken[]): TokenStatistics {
    const referenceDate = new Date();
    referenceDate.setDate(referenceDate.getDate() - 7);
  
    return tokens.reduce(
      (acc, token) => {
        acc.totalTokens += 1;
  
        if (token.activatedAt) {
          const activationDate = new Date(token.activatedAt);
          acc.totalActivatedTokens += 1;
  
          acc.totalExpiredTokens += activationDate < referenceDate ? 1 : 0;
        } else {
          acc.totalNotUsedTokens += 1;
        }
  
        return acc;
      },
      {
        totalTokens: 0,
        totalActivatedTokens: 0,
        totalExpiredTokens: 0,
        totalNotUsedTokens: 0,
      }
    );
  }

  const tokenStatistics = calculateTokenStatistics(tokensData)

  const infoCardsData = [
    { title: translate(TranslationKeysEnum.TOTAL_TOKEN_TITLE), value: tokenStatistics.totalTokens, icon: '/images/infoIconPerson.png' },
    { title: translate(TranslationKeysEnum.TOTAL_ACTIVATED_TOKEN_TITLE), value: tokenStatistics.totalActivatedTokens, icon: '/images/infoIconBox.png' },
    { title: translate(TranslationKeysEnum.TOTAL_EXPIRED_TOKEN_TITLE), value: tokenStatistics.totalExpiredTokens, icon: '/images/infoIconGraph.png' },
    { title: translate(TranslationKeysEnum.TOTAL_AVAILABLE_TOKEN_TITLE), value: tokenStatistics.totalNotUsedTokens, icon: '/images/infoIconHistory.png' },
  ]

  const tokensTableColumns = [
    translate(TranslationKeysEnum.TOKENS_COLUMN_CODE),
    translate(TranslationKeysEnum.TOKENS_COLUMN_ACTIVATED_AT),
    translate(TranslationKeysEnum.TOKENS_COLUMN_COMPANY_NAME),
    translate(TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID),
    translate(TranslationKeysEnum.TOKENS_COLUMN_STATUS),
  ];

  const tokensColumnMapping = {
    row1: 'code',
    row2: 'activatedAt',
    row3: 'companyName',
    row4: 'companyId',
    row5: 'status',
  }

  const tokensColorConfig = [
    {
      columnName: translate(TranslationKeysEnum.TOKENS_COLUMN_STATUS),
      colors: { green: translate(TranslationKeysEnum.TOKEN_STATUS_AVAILABLE), red: translate(TranslationKeysEnum.TOKEN_STATUS_EXPIRED), yellow: translate(TranslationKeysEnum.TOKEN_STATUS_USED)}
    },
  ]

  const tokensTableData = generateTableData(tokensData, tokensColumnMapping)

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(TranslationKeysEnum.TOKENS_TITLE)}</DashboardTitle>
        <InfoCards cards={infoCardsData} />
        <CustomTable columns={tokensTableColumns} data={tokensTableData} colorConfig={tokensColorConfig} collapseItemsQuantity={5} editContent={<></>}/>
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
function setCompaniesData(companies: any) {
  throw new Error('Function not implemented.')
}

