import React, { useState, useEffect } from 'react'
import { styled } from '@/styles'
import BackgroundImage from '../BackgroundImage'
import FormContainer from '../FormContainer'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { useRouter } from 'next/router'
import Loading from '../Loading';
import { useLocale } from '../Contexts/LocaleContext';
import { useCompany } from '../Contexts/CompanyContext';
import { initMercadoPago } from '@mercadopago/sdk-react'
import { Payment } from '@mercadopago/sdk-react';
import { IProcessPayment, processPayment } from '@/http/routes/payment.routes'
import { returnPaymentCustomization } from '@/utils/returnPaymentCustomization'
import StatusScreenBrick from '../Specific/StatusScreenBrick'

const PaymentPage: React.FC = () => {
  const { locale } = useLocale();
  const { company } = useCompany();
  const router = useRouter()

  const [isLoaded, setIsLoaded] = useState(false);
  const [paymentId, setPaymentId] = useState<string | undefined>(undefined);

  useEffect(() => {
    initMercadoPago(process.env.NEXT_PUBLIC_MERCADO_PAGO_KEY || '', );

    if (company?.payDate) {
      const referenceDateNow = new Date();
      const payDate = new Date(company.payDate);
      const oneMonthLater = new Date(payDate);
      oneMonthLater.setMonth(payDate.getMonth() + 1);

      if (oneMonthLater > referenceDateNow) {
        router.push('/')
      }
    }

    setIsLoaded(true)
  }, []);

  const onPaymentSubmit = async (data: IProcessPayment) => {
    console.log(data)
    const processPaymentResponse = await processPayment(data)
    setPaymentId(processPaymentResponse?.id)
    return processPaymentResponse
  }

  const handlePaymentSuccessfullyAccountRedirect = () => {
    router.push('/user/dashboard')
  }

  const initialization = {
    amount: 1,
    preferenceId: company?.id,
   };

  const customization = returnPaymentCustomization()

  if (!isLoaded) return <Loading isLoading={!isLoaded} size='lg'/>;

  return (
    <PaymentPageContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png'/>
          <FormContainer
            title={translate(locale, TranslationKeysEnum.MONTHLY_PAYMENT_RENEWAL)}
          >
            <MarginTopWrapper>
            {!!paymentId ? <StatusScreenBrick paymentId={paymentId} onReady={handlePaymentSuccessfullyAccountRedirect}/> : 
              <Payment 
                initialization={initialization}
                customization={customization}
                onSubmit={onPaymentSubmit}
              />
            }
            </MarginTopWrapper>
          </FormContainer>
        </ContentWrapper>
      </MainBackground>
    </PaymentPageContainer>
  )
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
  minHeight: '300px',
  marginTop: '$xxl'
})

export default PaymentPage
