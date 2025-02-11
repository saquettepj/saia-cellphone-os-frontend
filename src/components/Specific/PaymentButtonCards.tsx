import { translate } from '@/i18n/translate';
import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import React, { useEffect, useState } from 'react';
import { useLocale } from '../Contexts/LocaleContext';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ISystemConfig } from '@/interfaces/ISystemConfig';
import { getSystemConfig } from '@/http/routes/system.routes';
import Loading from '../Loading';
import FormContainer from '../FormContainer';
import CustomButton from '../CustomButton';

interface PaymentButtonCardProps {
  title: string;
  amount: number;
  onClick: () => void;
  setSubscriptionAgreementModal?: React.Dispatch<React.SetStateAction<ISubscriptionAgreementModal>>;
}

interface ISubscriptionAgreementModal {
  show: boolean;
  onClick: () => void;
}

interface PaymentButtonCardsProps {
  cards: PaymentButtonCardProps[];
  nfeCards: PaymentButtonCardProps[];
  isVertical?: boolean;
}

const PaymentButtonCard: React.FC<PaymentButtonCardProps> = ({ title, amount, onClick, setSubscriptionAgreementModal }) => {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    !!setSubscriptionAgreementModal && setSubscriptionAgreementModal({ show: true, onClick }); 
  };

  return (
    <CardWrapper
      onMouseDown={handleMouseDown}
    >
      <CardContent>
        <CardTitle>{title}</CardTitle>
        <AmountTitle>{`R$ ${amount},00`}</AmountTitle>
      </CardContent>
    </CardWrapper>
  );
};

const PaymentButtonCards: React.FC<PaymentButtonCardsProps> = ({ cards, nfeCards }) => {
  const resetSubscriptionAgreementModalObject: ISubscriptionAgreementModal = {
    show: false,
    onClick: () => {},
  }
  const [isLoaded, setIsLoaded] = useState(false);
  const [systemConfig, setSystemConfig] = useState<ISystemConfig>();
  const [subscriptionAgreementModal, setSubscriptionAgreementModal] = useState<ISubscriptionAgreementModal>(resetSubscriptionAgreementModalObject);
  const { locale } = useLocale();

  const loadSystemConfig = async () => {
      setIsLoaded(false)
      if (!systemConfig) {
        getSystemConfig().then((response) => setSystemConfig(response)).catch(() => {})
      }
      setIsLoaded(true)
    };
  
  useEffect(() => {
    loadSystemConfig()
  }, []);

  const subscriptionAgreementContentModal = () => (
    <FormContainer
      title={translate(locale, TranslationKeysEnum.SUBSCRIPTION_AGREEMENT)}
      isModal
      size='lg'
      hasContentFade
      closeModal={() => setSubscriptionAgreementModal(resetSubscriptionAgreementModalObject)}
    >
      {!systemConfig || !systemConfig?.subscriptionAgreement ? <LoadingWrapper><Loading size='md'/></LoadingWrapper> : <>
        <TextBox>
          {systemConfig?.subscriptionAgreement}
        </TextBox>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.ACCEPTED)}
          size="max"
          variant="primary"
          onClick={subscriptionAgreementModal.onClick}
        />
      </>}
    </FormContainer>
  )

  if (!isLoaded) {
    return <LoadingWrapper><Loading size='md'/></LoadingWrapper>
  }

  return (<PaymentWrapper>
    {!!subscriptionAgreementModal.show && subscriptionAgreementContentModal()}
    <PaymentButtonCardsWrapper>
      {cards.map((card, index) => (
        <PaymentButtonCard key={index} {...card} setSubscriptionAgreementModal={setSubscriptionAgreementModal}/>
      ))}
    </PaymentButtonCardsWrapper>

    <WrapperTitle>{translate(locale, TranslationKeysEnum.EMISSION_AND_CANCELLATION_NFCE)}</WrapperTitle>
    <PaymentButtonCardsWrapper>
      {nfeCards.map((card, index) => (
        <PaymentButtonCard key={index} {...card} setSubscriptionAgreementModal={setSubscriptionAgreementModal}/>
      ))}
    </PaymentButtonCardsWrapper>
  </PaymentWrapper>)
};

const LoadingWrapper = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  height: '300px'
})

const PaymentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
});

const PaymentButtonCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '$xxl',
  marginBottom: '$xl',
  justifyContent: 'center',
});

const WrapperTitle = styled('h1', {
  paddingRight: '$sm',
  fontSize: '$xl',
  marginTop: '$ul',
  fontWeight: 600,
  color: '$textPrimary',
});

const CardWrapper = styled('div', {
  flexDirection: 'column',
  padding: '$xxl $ul',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  width: '25%',
  cursor: 'pointer',
  '&:hover': {
    animation: `${animations.minScaleUp} 0.1s ease-in-out forwards`,
  },
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  alignSelf: 'center',
});

const CardTitle = styled('h2', {
  paddingRight: '$sm',
  fontSize: '$xl',
  marginTop: '$md',
  fontWeight: 600,
  color: '$textPrimary',
  padding: '0px'
});

const AmountTitle = styled('h2', {
  paddingRight: '$sm',
  fontSize: '$xl',
  marginTop: '$lg',
  fontWeight: 600,
  color: '$secondaryColor',
  padding: '0px',
  whiteSpace: 'nowrap'
});

const TextBox = styled('span', {
  display: 'flex',
  alignItems: 'center',
  textAlign: 'justify',
  whiteSpace: 'pre-wrap', 
  marginTop: '$xxl',
  height: '100%',
})

export default PaymentButtonCards;
