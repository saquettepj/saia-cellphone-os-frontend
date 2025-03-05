import React, { useEffect, useState } from 'react'
import InfoCards from '../InfoCards'
import CustomTable from '../CustomTable'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { getCompanies } from '@/http/routes/company.routes'
import { createAccessToken, getAccessTokens, ICreateAccessToken, IUpdateAccessToken, updateAccessToken } from '@/http/routes/accessToken.routes'
import { IAccessToken } from '@/interfaces/IAccessToken'
import Loading from '../Loading'
import { UpdateAccessTokenValidator, UpdateAccessTokenValidatorData } from '@/validators/UpdateAccessTokenValidator'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import { ICompany } from '@/interfaces/ICompany'
import { generateOptionsDataWithLabel } from '@/utils/generateOptionsDataWithLabel'
import FormContainer from '../FormContainer'
import CustomButton from '../CustomButton'
import InputField from '../InputField'
import SelectField from '../SelectField'
import { CreateAccessTokenValidator, CreateAccessTokenValidatorData } from '@/validators/CreateAccessTokenValidator'
import { useLocale } from '../Contexts/LocaleContext'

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
  const { locale } = useLocale();
  const [companiesData, setCompaniesData] = useState<ICompany[]>([]);
  const [tokensData, setTokensData] = useState<IEnhancedAccessToken[]>([]);
  
  const [updateTokenFormData, setUpdateTokenFormData] = useState<UpdateAccessTokenValidatorData>()
  const [updateTokenFormErrors, setUpdateTokenFormErrors] = useState<{ [key in keyof UpdateAccessTokenValidatorData]?: string }>({})

  const [createTokenFormData, setCreateTokenFormData] = useState<CreateAccessTokenValidatorData>()
  const [createTokenFormErrors, setCreateTokenFormErrors] = useState<{ [key in keyof CreateAccessTokenValidatorData]?: string }>({})

  const [isLoaded, setIsLoaded] = useState(false);

  const loadTokensData = async () => {
    setIsLoaded(false)
    
    Promise.all([getCompanies(), getAccessTokens()])
    .then(([companyResponse, accessTokenResponse]) => {

      const referenceDate = new Date();
      referenceDate.setDate(referenceDate.getDate() - 7);

      const enhancedTokensData = accessTokenResponse.accessTokens.map((token) => {
        const company = companyResponse.companies.find((comp) => comp.id === token.companyId);
        const companyName = company ? company.name : '';

        let status: string;
        if (!token.activatedAt) {
          status = translate(locale, TranslationKeysEnum.TOKEN_STATUS_AVAILABLE);
        } else {
          const activationDate = new Date(token.activatedAt);
          status = activationDate < referenceDate ? translate(locale, TranslationKeysEnum.TOKEN_STATUS_EXPIRED) : translate(locale, TranslationKeysEnum.TOKEN_STATUS_USED);
        }

        return { ...token, companyName, status };
      });

      setCompaniesData(companyResponse.companies)
      setTokensData(enhancedTokensData);
    })
    .catch(() => {})
    .finally(() => setIsLoaded(true));

    setIsLoaded(true)
  };


  useEffect(() => {loadTokensData()}, []);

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
    { title: translate(locale, TranslationKeysEnum.TOTAL_TOKEN_TITLE), value: tokenStatistics.totalTokens, icon: '/images/infoIconPerson.png' },
    { title: translate(locale, TranslationKeysEnum.TOTAL_ACTIVATED_TOKEN_TITLE), value: tokenStatistics.totalActivatedTokens, icon: '/images/infoIconBox.png' },
    { title: translate(locale, TranslationKeysEnum.TOTAL_EXPIRED_TOKEN_TITLE), value: tokenStatistics.totalExpiredTokens, icon: '/images/infoIconGraph.png' },
    { title: translate(locale, TranslationKeysEnum.TOTAL_AVAILABLE_TOKEN_TITLE), value: tokenStatistics.totalNotUsedTokens, icon: '/images/infoIconHistory.png' },
  ]

  const tokensTableColumns = [
    translate(locale, TranslationKeysEnum.TOKENS_COLUMN_CODE),
    translate(locale, TranslationKeysEnum.TOKENS_COLUMN_ACTIVATED_AT),
    translate(locale, TranslationKeysEnum.TOKENS_COLUMN_COMPANY_NAME),
    translate(locale, TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID),
    translate(locale, TranslationKeysEnum.TOKENS_COLUMN_STATUS),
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
      columnName: translate(locale, TranslationKeysEnum.TOKENS_COLUMN_STATUS),
      colors: { green: translate(locale, TranslationKeysEnum.TOKEN_STATUS_AVAILABLE), red: translate(locale, TranslationKeysEnum.TOKEN_STATUS_EXPIRED), yellow: translate(locale, TranslationKeysEnum.TOKEN_STATUS_USED)}
    },
  ]

  const tokensTableData = generateTableData(locale, tokensData, tokensColumnMapping)

  const handleTokenFormDataChange = (field: keyof UpdateAccessTokenValidatorData) => (value: string | number | undefined) => {
    setUpdateTokenFormData((prevData) => ({ ...prevData, [field]: (value || '').toString()}));
    setUpdateTokenFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateTokenSubmit = async (originalDataObject: Partial<IAccessToken>, closeModal: () => void) => {
    try {
      UpdateAccessTokenValidator.parse(updateTokenFormData)

      if (originalDataObject?.code && updateTokenFormData) {
        const entity: IUpdateAccessToken = {
          companyId: updateTokenFormData.companyId,
        }

        await updateAccessToken(originalDataObject?.code, entity)

        toast.success(translate(locale, TranslationKeysEnum.TOKEN_UPDATE_SUCCESS))
      }

      loadTokensData()
      setUpdateTokenFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateAccessTokenValidatorData>(locale, err, setUpdateTokenFormErrors)
    }
  }

  const returnTokenEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IAccessToken> = revertSingleRow(locale, (data || []), tokensColumnMapping);

    if (!updateTokenFormData) {
      setUpdateTokenFormData({
        companyId: originalDataObject?.companyId || '',
      });
    }

    const filteredCompaniesData = companiesData.filter(company => !company.accessToken)
    
    const companiesOptions = generateOptionsDataWithLabel(filteredCompaniesData || [], 'CNPJ', 'id')

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.ACCESS_TOKEN)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateTokenFormData(undefined); setUpdateTokenFormErrors({})}}
      >
        {!updateTokenFormData?.companyId && <SelectField  
          label={translate(locale, TranslationKeysEnum.COMPANY_CNPJ)}
          showPartialValue
          options={companiesOptions}
          searchActivated
          value={updateTokenFormData?.companyId || ''}
          onChange={handleTokenFormDataChange('companyId')}
          error={updateTokenFormErrors.companyId}
        />}
        <InputField  
          label={translate(locale, TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID)}
          type='text'
          disabled
          disableCopyPaste
          value={updateTokenFormData?.companyId || ''}
          onChange={() => {}}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateTokenSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleCreateTokenFormDataChange = (field: keyof CreateAccessTokenValidatorData) => (value: string | number | undefined) => {
    setCreateTokenFormData((prevData) => ({ ...prevData, [field]: (value || '').toString()}));
    setCreateTokenFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleAddTokenSubmit = async (closeModal: () => void) => {
    try {
      if (createTokenFormData) {
        CreateAccessTokenValidator.parse(createTokenFormData)
      }

      const entity: ICreateAccessToken = {
        companyId: createTokenFormData?.companyId,
      }

      await createAccessToken(entity)

      toast.success(translate(locale, TranslationKeysEnum.TOKEN_CREATE_SUCCESS))


      loadTokensData()
      setCreateTokenFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<CreateAccessTokenValidatorData>(locale, err, setCreateTokenFormErrors)
    }
  }

  const disableTokenCustomModalContentFunction = (rowData?: { [key: string]: any }) => {
    if (rowData) {
      const originalDataRow = revertSingleRow(locale, rowData, tokensColumnMapping) as IAccessToken & {status: string}
      return !!originalDataRow.companyId
    }
  
    return false
  }

  const returnTokenAddContentModal = (closeModal: () => void) => {
    const filteredCompaniesData = companiesData.filter(company => !company.accessToken)
    const companiesOptions = generateOptionsDataWithLabel(filteredCompaniesData || [], 'CNPJ', 'id')

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.ACCESS_TOKEN)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setCreateTokenFormData(undefined); setCreateTokenFormErrors({})}}
      >
        <SelectField  
          label={translate(locale, TranslationKeysEnum.COMPANY_CNPJ)}
          showPartialValue
          options={companiesOptions}
          searchActivated
          value={createTokenFormData?.companyId || ''}
          onChange={handleCreateTokenFormDataChange('companyId')}
          error={createTokenFormErrors.companyId}
        />
        <InputField  
          label={translate(locale, TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID)}
          type='text'
          disabled
          disableCopyPaste
          value={createTokenFormData?.companyId || ''}
          onChange={() => {}}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CREATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleAddTokenSubmit(closeModal)}
        />
      </FormContainer>
    );
  };

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.TOKENS_DASHBOARD_TITLE)}</DashboardTitle>
        <InfoCards cards={infoCardsData} />
        <CustomTable
          title={translate(locale, TranslationKeysEnum.TOKENS)} 
          columns={tokensTableColumns}
          data={tokensTableData}
          sortBy={translate(locale, TranslationKeysEnum.TOKENS_COLUMN_STATUS)}
          colorConfig={tokensColorConfig}
          collapseItemsQuantity={5}
          customModalContent={returnTokenEditContentModal}
          customIconPath='/images/editIcon.png'
          disableCustomModalContentFunction={disableTokenCustomModalContentFunction}
          addRowContent={returnTokenAddContentModal}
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

export default ADMTokenContent


