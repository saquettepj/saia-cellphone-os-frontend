import React from 'react';
import { styled } from '@/styles';

interface SeparatorProps {
  size?: 'bigger' | 'equal' | 'lesser'; 
  margin?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
}

const Separator: React.FC<SeparatorProps> = ({
  margin = 'md',
  size = 'lesser'
}) => {
  return <StyledSeparator margin={margin} size={size}/>;
};

const StyledSeparator = styled('div', {
  display: 'flex',
  minHeight: '1px',
  maxHeight: '1px',
  backgroundColor: '$borderColor',
  alignSelf: 'center',

  variants: {
    margin: {
      sm: { marginTop: '$sm', marginBottom: '$sm' },
      md: { marginTop: '$md', marginBottom: '$md' },
      lg: { marginTop: '$lg', marginBottom: '$lg' },
      xl: { marginTop: '$xl', marginBottom: '$xl' },
      xxl: { marginTop: '$xxl', marginBottom: '$xxl' },
    },
    size: {
      bigger: { width: '101%' },
      equal: { width: '100%' },
      lesser: { width: '98%' },
    },
  },
});

export default Separator;
