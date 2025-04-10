import React, { useState, useEffect } from 'react'
import { styled } from '@/styles'
import BackgroundImage from '../BackgroundImage'
import FormContainer from '../FormContainer'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { useRouter } from 'next/router'
import Loading from '../Loading';
import { useLocale } from '../Contexts/LocaleContext';
import { Company, useCompany } from '../Contexts/CompanyContext';
import { getPaymentStatus, IProcessPayment, processPayment } from '@/http/routes/payment.routes'
import StatusScreenBrick from '../Specific/StatusScreenBrick'
import CustomButton from '../CustomButton'
import Separator from '../Separator'
import PaymentBrick from '../Specific/PaymentBrick'
import { toast } from 'react-toastify'
import { returnExpirationDateByPayType } from '@/utils/returnExpireDateByPayType'
import { AccountPayTypeEnum } from '@/i18n/enums/DataKeyEnum'
import { returnAmountByPayType } from '@/utils/returnAmountByPayType'
import PaymentButtonCards from '../Specific/PaymentButtonCards'
import { returnPayType } from '@/utils/returnPayType'

const PaymentPage: React.FC = () => {
  const { locale } = useLocale();
  const { company, setCompany } = useCompany();
  const router = useRouter()

  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const [paymentId, setPaymentId] = useState<string | number | undefined>(undefined);
  const [paymentType, setPaymentType] = useState<AccountPayTypeEnum | undefined>(undefined);
  const [withNfce, setWithNfce] = useState<boolean | undefined>(false);

  const checkPaymentStatus = (status: string | undefined, id: string | number | undefined, date_approved?: string | undefined, amount?: number) =>  {
    setIsLoaded(false)
    if (status && status === 'approved' && date_approved) {
      setCompany({...company, payDate: !!date_approved ? new Date(date_approved) : null} as Company)
      toast.success(translate(locale, TranslationKeysEnum.SYSTEM_ACTIVATED_SUCCESSFULLY))

      router.push("/")
      setIsLoaded(true)
      return
    }
    if (status && status !== 'approved' && id) {
      setPaymentId(id)
      if (amount) {
        const processType = returnPayType(amount)
        setPaymentType(processType.payType)
        setWithNfce(processType.withNfe)
      }
      setIsLoaded(true)
      return
    }
  }

  const loadPaymentData = async () => {
    setIsLoaded(false);
    try {
      const response = await getPaymentStatus();
      checkPaymentStatus(response.status, response.id, response?.date_approved, response.transaction_amount);
    } catch (error) {} finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    setIsPageLoaded(false)

    if (company?.payDate) {
      const referenceDateNow = new Date();
      const expirationDate = returnExpirationDateByPayType(company?.payDate, company?.payType || null)

      if (expirationDate > referenceDateNow) {
        router.push('/')
      }
    }

    loadPaymentData()

    setIsPageLoaded(true)
  }, []);

  if (!isPageLoaded) {
    return <Loading isLoading={!isPageLoaded} size='lg'/>
  }

  const buttonCardsData = [
    {
      title: translate(locale, AccountPayTypeEnum.MONTHLY),
      amount: returnAmountByPayType(AccountPayTypeEnum.MONTHLY),
      onClick: () => {setPaymentType(AccountPayTypeEnum.MONTHLY); setWithNfce(false)},
      isActive: paymentType === AccountPayTypeEnum.MONTHLY && !withNfce
    },
    {
      title: translate(locale, AccountPayTypeEnum.SEMIANNUAL),
      amount: returnAmountByPayType(AccountPayTypeEnum.SEMIANNUAL),
      onClick: () => {setPaymentType(AccountPayTypeEnum.SEMIANNUAL); setWithNfce(false)},
      isActive: paymentType === AccountPayTypeEnum.SEMIANNUAL && !withNfce
    },
    {
      title: translate(locale, AccountPayTypeEnum.ANNUAL),
      amount: returnAmountByPayType(AccountPayTypeEnum.ANNUAL),
      onClick: () => {setPaymentType(AccountPayTypeEnum.ANNUAL); setWithNfce(false)},
      isActive: paymentType === AccountPayTypeEnum.ANNUAL && !withNfce
    },
  ]

/* DISABLED_CODE  const buttonCardsWithNfe= [
    {
      title: translate(locale, AccountPayTypeEnum.MONTHLY),
      amount: returnAmountByPayType(AccountPayTypeEnum.MONTHLY, true),
      onClick: () => {setPaymentType(AccountPayTypeEnum.MONTHLY); setWithNfce(true)},
      isActive: paymentType === AccountPayTypeEnum.MONTHLY && withNfce
    },
    {
      title: translate(locale, AccountPayTypeEnum.SEMIANNUAL),
      amount: returnAmountByPayType(AccountPayTypeEnum.SEMIANNUAL, true),
      onClick: () => {setPaymentType(AccountPayTypeEnum.SEMIANNUAL); setWithNfce(true)},
      isActive: paymentType === AccountPayTypeEnum.SEMIANNUAL && withNfce
    },
    {
      title: translate(locale, AccountPayTypeEnum.ANNUAL),
      amount: returnAmountByPayType(AccountPayTypeEnum.ANNUAL, true),
      onClick: () => {setPaymentType(AccountPayTypeEnum.ANNUAL); setWithNfce(true)},
      isActive: paymentType === AccountPayTypeEnum.ANNUAL && withNfce
    },
  ] */

  const onPaymentSubmit = async (data: IProcessPayment) => {
    const paymentResponse = await processPayment(data)
    checkPaymentStatus(paymentResponse.status, paymentResponse.id, paymentResponse?.date_approved)
  }

  const amount = returnAmountByPayType(paymentType, withNfce)

  const systemFeatures = [
    translate(locale, TranslationKeysEnum.UNLIMITED_CLIENT_REGISTRATION),
    translate(locale, TranslationKeysEnum.UNLIMITED_PRODUCT_REGISTRATION),
    translate(locale, TranslationKeysEnum.VIEW_INVOICES),
    translate(locale, TranslationKeysEnum.TRACK_SERVICES),
    translate(locale, TranslationKeysEnum.PRINT_SERVICE_ORDER),
  ];

  if (!paymentType) {
    return (
      <PaymentPageContainer>
        <MainBackground>
          <ContentWrapper>
            <BackgroundImage src='/images/backgroundLoginImage.png'/>
            <FormContainer
              title={translate(locale, TranslationKeysEnum.SUBSCRIPTION_PLAN)}
              size='lg'
            >
              <PaymentButtonCards cards={buttonCardsData} /* DISABLED_CODE nfeCards={buttonCardsWithNfe} */ isVertical/>
              <FeatureListContainer>
                {systemFeatures.map((feature, index) => (
                  <FeatureItem key={index}>{feature}</FeatureItem>
                ))}
              </FeatureListContainer>
            </FormContainer>
          </ContentWrapper>
        </MainBackground>
      </PaymentPageContainer>
    )
  } else {
    return (
      <PaymentPageContainer>
        <MainBackground>
          <ContentWrapper>
            <BackgroundImage src='/images/backgroundLoginImage.png'/>
            <FormContainer
              title={`${translate(locale, TranslationKeysEnum.PLAN_RENEWAL)} ${translate(locale, paymentType)} ${!!withNfce ? translate(locale, TranslationKeysEnum.WITH_NFCE): ''}`}
              description={!paymentId ? `${translate(locale, TranslationKeysEnum.ONLY_FOR)} R$ ${amount},00.` : ''}
              goBack={() => {setPaymentType(undefined); setPaymentId(undefined); setWithNfce(false)}}
              size='lg'
              hasContentFade
            >
              {!isLoaded ? <MarginTopWrapper><Loading isLoading={!isLoaded} size='md'/></MarginTopWrapper> : <>
              <>
                {!!paymentId && <ButtonContainer>
                      <CustomButton text={translate(locale, TranslationKeysEnum.CHANGE_PAYMENT_METHOD)} onClick={() => setPaymentId(undefined)} size='max'/>
                      <CustomButton text={translate(locale, TranslationKeysEnum.VERIFY_PAYMENT)} onClick={loadPaymentData} size='max'/>
                    </ButtonContainer>
                  }
                {!!paymentId && <Separator size='lesser' margin='xxl'/>}
              </>
                {!!paymentId ? <StatusScreenBrick paymentId={paymentId}/> :
                  isLoaded === true && <PaymentBrick
                    locale={locale}
                    companyId={company?.id || ''}
                    amount={amount}
                    onSubmit={onPaymentSubmit}
                  />
                }
              </>}
            </FormContainer>
          </ContentWrapper>
        </MainBackground>
      </PaymentPageContainer>
    )
  }
}

const PaymentPageContainer = styled('main', {
  backgroundColor: '$background',
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
})

const MainBackground = styled('div', {
  backgroundColor: '$primaryColor',
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
})

const ContentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$xxl $xl',
})

const MarginTopWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$xxl',
})

const ButtonContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
})

const FeatureListContainer = styled('div', {
  padding: '0 $lg',
  marginTop: '$lg',
  border: '1px solid $secondaryColor',
  borderRadius: '$md',
  width: '85%',
  display: 'flex',
  flexDirection: 'column',

  '@lg': {
    width: '82%',
  },

  '@md': {
    width: '95%'
  },
});

const FeatureItem = styled('div', {
  fontSize: '$md',
  color: '$textColor',
  padding: '$md',
  textAlign: 'left',
  display: 'flex',
  alignItems: 'center',
  gap: '$sm',
  borderBottom: '1px solid $secondaryColor',

  '&::before': {
    content: '"•"',
    color: '$secondaryColor',
    fontWeight: 'bold',
  },

  '&:last-child': {
    borderBottom: 'none',
  },

  '@lg': {
    fontSize: '$sm',
  },
});

export default PaymentPage
