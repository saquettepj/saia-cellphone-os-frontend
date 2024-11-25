import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import React from 'react';

interface ButtonCardProps {
  title: string;
  icon: string;
  onClick: () => void;
  isActiveByDefault?: boolean
}

interface ButtonCardsProps {
  cards: ButtonCardProps[];
}

const ButtonCard: React.FC<ButtonCardProps> = ({ title, icon, onClick, isActiveByDefault }) => {
  const [isActive, setIsActive] = React.useState(!!isActiveByDefault);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsActive((prev) => !prev);
    onClick();
  };

  return (
    <CardWrapper
      isActive={isActive}
      onMouseDown={handleMouseDown}
    >
      <CardContent>
        <CardTitle>{title}</CardTitle>
      </CardContent>
      <CardIcon src={icon} alt={`${title} icon`} />
    </CardWrapper>
  );
};

const ButtonCards: React.FC<ButtonCardsProps> = ({ cards }) => (
  <ButtonCardsWrapper>
    {cards.map((card, index) => (
      <ButtonCard key={index} {...card} />
    ))}
  </ButtonCardsWrapper>
);

const ButtonCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '$xl',
});

const CardWrapper = styled('div', {
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  width: '25%',
  padding: '$lg $lg $xl $lg',
  cursor: 'pointer',
  opacity: 0.4,
  '&:hover': {
    animation: `${animations.minScaleUp} 0.1s ease-in-out forwards`,
  },
  variants: {
    isActive: {
      true: {
        opacity: 1,
        animation: `${animations.minScaleUp} 0.1s ease-in-out forwards`,
      },
      false: {
        opacity: 0.4,
      },
    },
  },
  '@media (max-width: 1300px)': {
    flexDirection: 'column',
  },
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  '@media (max-width: 1300px)': {
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    alignSelf: 'center',
  },
});

const CardTitle = styled('h2', {
  paddingRight: '$sm',
  fontSize: '$md',
  marginTop: '$md',
  fontWeight: 600,
  color: '$textPrimary',
  '@media (max-width: 1300px)': {
    padding: '0px'
  },
});

const CardIcon = styled('img', {
  width: '60px',
  height: '60px',
  objectFit: 'contain',
  marginLeft: '$sm',
  '@media (max-width: 1300px)': {
    marginTop: '$md',
    width: '30px',
    height: '30px',
    alignSelf: 'center',
    marginLeft: '0px'
  },
});

export default ButtonCards;
