import React from 'react'
import { styled } from '@/styles'

interface CustomButtonProps {
  text: string
  size?: 'md' | 'xl' | 'max'
  variant?: 'primary' | 'secondary'
  type?: 'button' | 'submit'
  onClick?: () => void
}

const CustomButton: React.FC<CustomButtonProps> = ({ text, size = 'md', variant = 'primary', type = 'button', onClick }) => {
  return (
    <StyledButton size={size} variant={variant} onClick={onClick} type={type}>
      {text}
    </StyledButton>
  )
}

const StyledButton = styled('button', {
  borderRadius: '$md',
  alignSelf: 'center',
  marginTop: '$xxl',
  maxWidth: '100%',
  textAlign: 'center',
  letterSpacing: '-0.07px',
  padding: '$md $xxl',
  fontWeight: 700,
  fontSize: '20px',
  fontFamily: '$primary',
  border: 'none',
  cursor: 'pointer',
  '@media (max-width: 991px)': {
    marginTop: '$xl',
    padding: '$md $lg',
  },
  variants: {
    size: {
      md: { width: '200px' },
      xl: { width: '418px' },
      max: { width: '100%' },
    },
    variant: {
      primary: {
        backgroundColor: '$primaryColor',
        color: '$background',
      },
      secondary: {
        backgroundColor: '$secondaryColor',
        color: '$textPrimary',
      },
    },
  },
})

export default CustomButton
