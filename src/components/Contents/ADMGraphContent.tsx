import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { getCompany } from '@/http/routes/company.routes'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { animations } from '@/styles/animations'
import { useLocale } from '@/i18n/LocaleContext'


interface ADMGraphContentProps {}

const ADMGraphContent: React.FC<ADMGraphContentProps> = () => {
  const { locale } = useLocale();
  const [companiesData, setCompaniesData] = useState<ICompany[]>([]);

  const [isLoaded, setIsLoaded] = useState(false);

  const loadGraphsData = async () => {
    setIsLoaded(false)
    getCompany().then((response) => setCompaniesData(response.companies)).catch(() => {})
    setIsLoaded(true)
  };

  useEffect(() => {
    loadGraphsData()
  }, []);

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.TOKENS_DASHBOARD_TITLE)}</DashboardTitle>
        <BigCardWrapper>
          <BigCardContent>
            <CardTitle>{'Teste 1'}</CardTitle>
          </BigCardContent>
        </BigCardWrapper>
        <HorizontalCardWrapper>
          <CardContent>
            <CardTitle>{'Teste 2'}</CardTitle>
          </CardContent>
          <CardContent>
            <CardTitle>{'Teste 3'}</CardTitle>
          </CardContent>
          <CardContent>
            <CardTitle>{'Teste 4'}</CardTitle>
          </CardContent>
        </HorizontalCardWrapper>
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  height: '100%'
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',
})

const BigCardWrapper = styled('div', {
  display: 'flex',
  marginTop: '$xl',
  width: '100%',
  height: '55%',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`
});

const BigCardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  padding: '$xxl $xxl $xxl $xxl',
  width: '100%',
  height: '100%',
});

const HorizontalCardWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'start',
  justifyContent: 'space-between',
  gap: '$xl',
  borderRadius: '$lg',
  boxShadow: '$light',
  marginTop: '$xl',
  width: '100%',
  height: '45%',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  width: '100%',
  height: '100%',
  padding: '$xxl $xxl $xxl $xxl',
});

const CardTitle = styled('h2', {
  paddingRight: '$sm',
  fontSize: '$xl',
  fontWeight: 600,
  color: '$textPrimary',
});

export default ADMGraphContent


