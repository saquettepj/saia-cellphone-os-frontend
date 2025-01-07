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
import { getPaymentStatus, IProcessPayment, processPayment } from '@/http/routes/payment.routes'
import { returnPaymentCustomization } from '@/utils/returnPaymentCustomization'
import StatusScreenBrick from '../Specific/StatusScreenBrick'
import { IPaymentStatus } from '@/interfaces/IPaymentStatus'
import CustomButton from '../CustomButton'
import Separator from '../Separator'
import PaymentBrick from '../Specific/PaymentBrick'

const PaymentPage: React.FC = () => {
  const { locale } = useLocale();
  const { company } = useCompany();
  const router = useRouter()

  const [isLoaded, setIsLoaded] = useState(false);

  const [paymentId, setPaymentId] = useState<string | number | undefined>(undefined);

  const loadPaymentData = async () => {
    setIsLoaded(false)
    getPaymentStatus().then((response) => {response?.status === 'Pending' && setPaymentId(response.id)}).catch(() => {setIsLoaded(true)})
    setIsLoaded(true)
  };

  const checkPayment = async () => {
    if (company?.id) {
      getPaymentStatus().then((response) => {response?.status === 'Success' && router.push('/user/dashboard')}).catch()
    }
  };

  useEffect(() => {
    loadPaymentData()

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
    await processPayment(data)
    checkPayment()
  }

  if (!isLoaded) return <Loading isLoading={!isLoaded} size='lg'/>;

  const amount = 1

  return (
    <PaymentPageContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png'/>
          <FormContainer
            title={translate(locale, TranslationKeysEnum.MONTHLY_PAYMENT_RENEWAL)}
            description={`${translate(locale, TranslationKeysEnum.ONLY_FOR)} R$ ${amount},00.`}
          >
            {!!paymentId && <ButtonContainer>
                  <CustomButton text={translate(locale, TranslationKeysEnum.CHANGE_PAYMENT_METHOD)} onClick={() => setPaymentId(undefined)} size='max'/>
                  <CustomButton text={translate(locale, TranslationKeysEnum.VERIFY_PAYMENT)} onClick={() => router.push("/user/dashboard")} size='max'/>
                  <Separator size='lesser' margin='xxl'/>
                </ButtonContainer>
              }
            {!!paymentId ? <StatusScreenBrick paymentId={paymentId}/> :
              isLoaded === true && <PaymentBrick
                locale={locale}
                companyId={company?.id || ''}
                amount={amount}
                onSubmit={onPaymentSubmit}
              />
            }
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

const ButtonContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
})

export default PaymentPage
