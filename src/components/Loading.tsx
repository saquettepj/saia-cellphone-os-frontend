import { theme } from '@/styles';
import React from 'react';
import { MoonLoader } from 'react-spinners';

interface LoadingProps {
  isLoading?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = {
  sm: 20,
  md: 50,
  lg: 100,
  xl: 150,
};

const Loading: React.FC<LoadingProps> = ({ isLoading = true, size = 'md' }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      width: '100%',
      height: '100%',
    }}>
      <MoonLoader color={theme.colors.primaryColor.value} loading={isLoading} size={sizeMap[size]} />
    </div>
  );
};

export default Loading;
