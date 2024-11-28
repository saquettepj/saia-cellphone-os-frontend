import React from 'react'
import { styled } from '@/styles'

interface CustomButtonProps {
  text: string
  disabled?: boolean,
  size?: 'md' | 'xl' | 'max'
  variant?: 'primary' | 'secondary'
  type?: 'button' | 'submit'
  onClick: () => void
}

const CustomButton: React.FC<CustomButtonProps> = ({ text, disabled = false, size = 'md', variant = 'primary', type = 'button', onClick }) => {
  return (
    <StyledButton
      size={size}
      variant={variant}
      onClick={disabled ? undefined : onClick}
      type={type}
      disabled={disabled}
    >
      {text}
    </StyledButton>
  )
}

const StyledButton = styled('button', {
  display: 'flex',
  borderRadius: '$md',
  alignSelf: 'center',
  justifyContent: 'center',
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
  '&:hover': {
    opacity: 0.9,
  },
  variants: {
    size: {
      md: { width: '200px' },
      xl: { width: '418px' },
      max: { width: '100%' },
    },
    disabled: {
      true: {
        opacity: '0.5',
        cursor: 'not-allowed',
        '&:hover': {
          opacity: 0.5,
        },
      }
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
