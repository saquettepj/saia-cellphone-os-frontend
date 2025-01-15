import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { getCompany, IUpdateCompany, IUpdateCompanyHasCost, IUpdateCompanyPassword, IUpdateCompanyTerms, IUpdateCompanyTextMessage, updateCompany, updateCompanyHasCost, updateCompanyPassword, updateCompanyTerms, updateCompanyTextMessage } from '@/http/routes/company.routes'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { useLocale } from '../Contexts/LocaleContext'
import { useCompany } from '../Contexts/CompanyContext'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import InputField from '../InputField'
import CustomButton from '../CustomButton'
import { AccountPayTypeEnum, BrazilStatesEnum } from '@/i18n/enums/DataKeyEnum'
import { UpdateCompanyValidator, UpdateCompanyValidatorData } from '@/validators/UpdateCompanyValidator'
import VideoLoop from '../VideoLoop'
import { animations } from '@/styles/animations'
import HelpButton from '../Specific/HelpButton'

interface UserHelpContentProps {}

const UserHelpContent: React.FC<UserHelpContentProps> = () => {
  const { company, setCompany } = useCompany();
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);

  const [companyData, setCompanyData] = useState<ICompany>();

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

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {

    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.HELP_PANEL)}</DashboardTitle>
        <Content>
          <ContentTitle>{translate(locale, TranslationKeysEnum.TRY_USING)}</ContentTitle>
          <SubContentTitle>{translate(locale, TranslationKeysEnum.REGISTRATION_OF_NEW_ELEMENTS)}</SubContentTitle>
          <SubContent>
            <VideoLoop src="/videos/createElement.mp4" />
          </SubContent>
          <SubContentTitle>{translate(locale, TranslationKeysEnum.TABLES_EXPANSION)}</SubContentTitle>
          <SubContent>
            <VideoLoop src="/videos/expandTable.mp4" />
          </SubContent>
          <SubContentTitle>{translate(locale, TranslationKeysEnum.SEARCH_BAR_IN_TABLES)}</SubContentTitle>
          <SubContent>
            <VideoLoop src="/videos/searchData.mp4" />
          </SubContent>
          <SubContentTitle>{translate(locale, TranslationKeysEnum.REGISTRATION_WITHIN_ORDER)}</SubContentTitle>
          <SubContent>
            <VideoLoop src="/videos/createInOrder.mp4" />
          </SubContent>
          <SubContentTitle>{translate(locale, TranslationKeysEnum.WORK_REPORT_VISUALIZATION)}</SubContentTitle>
          <SubContent>
            <VideoLoop src="/videos/showWorkReport.mp4" />
          </SubContent>
          <SubContentTitle>{translate(locale, TranslationKeysEnum.LIST_USAGE)}</SubContentTitle>
          <SubContent>
            <VideoLoop src="/videos/showList.mp4" />
          </SubContent>
        </Content>
        <HelpButton companyData={companyData}/>
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  fontFamily: '$primary',
  flexDirection: 'column',
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xxl',
})

const ContentTitle = styled('h2', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',
})

const Content = styled('div', {
  display: 'flex',
  flexDirection: "column",
  maxWidth: '70%',
  minWidth: '600px',
  marginTop: "$xl",
  padding: "$xl",
  boxShadow: "$slim",
  borderRadius: "$lg",
  backgroundColor: '$background',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards` 
})

const SubContentTitle = styled('h2', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$lg',
  marginTop: '$xxl',
  marginLeft: '$xl'
})

const SubContent = styled('div', {
  display: 'flex',
  minWidth: '300px',
  marginTop: "$sm",
  padding: "$sm $xl",
})

export default UserHelpContent


