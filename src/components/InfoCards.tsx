import { styled } from '@/styles';
import React from 'react';

interface InfoCardProps {
  title: string;
  value: string;
  icon: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, value, icon }) => (
  <CardWrapper>
    <CardContent>
      <CardTitle>{title}</CardTitle>
      <CardValue>{value}</CardValue>
    </CardContent>
    <CardIcon src={icon} alt={`${title} icon`} />
  </CardWrapper>
);

const InfoCards: React.FC = () => {
  const infos = [
    { title: 'Total Order', value: '89000', icon: 'https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/e256eba65020030fbbd1956924868768b06de229173de5391f59548295004f7a?apiKey=4a0654fcd11343dfb8001fa4976ddb00&' },
    { title: 'Total Nfe', value: '2040', icon: 'https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/143f7437a948e099b3f813facf6eabf3014f985360827b35aeb4d7dad2509e5b?apiKey=4a0654fcd11343dfb8001fa4976ddb00&' },
  ];

  return (
    <InfoCardsWrapper>
      {infos.map((info, index) => (
        <InfoCard key={index} {...info} />
      ))}
    </InfoCardsWrapper>
  );
};

const InfoCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '47px',
  '@media (max-width: 991px)': {
    flexWrap: 'wrap',
    marginTop: '40px',
  },
});

const CardWrapper = styled('div', {
  borderRadius: '14px',
  backgroundColor: '$background',
  boxShadow: '6px 6px 54px rgba(0, 0, 0, 0.05)',
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  width: '25%',
  padding: '12px 16px 46px',
  '@media (max-width: 991px)': {
    width: '100%',
    marginTop: '30px',
  },
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
});

const CardTitle = styled('h2', {
  fontSize: '16px',
  fontWeight: 600,
  color: '$textPrimary',
});

const CardValue = styled('p', {
  fontSize: '28px',
  fontWeight: 700,
  letterSpacing: '1px',
  color: '$textPrimary',
  marginTop: '30px',
});

const CardIcon = styled('img', {
  width: '60px',
  height: '60px',
  objectFit: 'contain',
});

export default InfoCards;
