import { styled, theme } from '@/styles';
import { animations } from '@/styles/animations';
import React from 'react';

interface PaymentButtonCardProps {
  title: string;
  amount: number;
  onClick: () => void;
}

interface PaymentButtonCardsProps {
  cards: PaymentButtonCardProps[];
  isVertical?: boolean;
}

const PaymentButtonCard: React.FC<PaymentButtonCardProps> = ({ title, amount, onClick }) => {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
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

const PaymentButtonCards: React.FC<PaymentButtonCardsProps> = ({ cards, isVertical = false }) => (
  <PaymentButtonCardsWrapper>
    {cards.map((card, index) => (
      <PaymentButtonCard key={index} {...card}/>
    ))}
  </PaymentButtonCardsWrapper>
);

const PaymentButtonCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '$xxl',
  marginBottom: '$xl',
  justifyContent: 'center',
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

export default PaymentButtonCards;
