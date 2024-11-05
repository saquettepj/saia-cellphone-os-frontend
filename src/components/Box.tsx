import { styled } from '@/styles';
import React, { ReactNode } from 'react';

interface BoxProps {
  children: ReactNode;
}

const Box: React.FC<BoxProps> = ({ children }) => {
  return <StyledBox>{children}</StyledBox>;
};

const StyledBox = styled('section', {
  paddingTop: '100px',
  paddingBottom: '100px',
  paddingLeft: '120px',
  paddingRight: '120px',
  position: 'relative',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  border: '1px solid $borderColor',
  display: 'flex',
  marginBottom: '-34px',
  width: '630px',
  maxWidth: '100%',
  flexDirection: 'column',
  justifyContent: 'center',
});

export default Box;
