import React from 'react'
import { styled } from '@/styles'

interface CustomButtonProps {
  text: string
  disabled?: boolean,
  verticalPosition?: 'start' | 'center' | 'end';
  horizontalPosition?: 'start' | 'center' | 'end';
  size?: 'sm' | 'md' | 'xl' | 'max'
  variant?: 'primary' | 'secondary' | 'danger'
  type?: 'button' | 'submit'
  marginOff?: boolean
  onClick: () => void
}

const CustomButton: React.FC<CustomButtonProps> = ({
  text,
  disabled = false,
  marginOff = false,
  size = 'md',
  variant = 'primary',
  type = 'button',
  onClick,
  verticalPosition,
  horizontalPosition,
}) => {
  return (
    <StyledButton
      marginOff={marginOff}
      size={size}
      variant={variant}
      verticalPosition={verticalPosition}
      horizontalPosition={horizontalPosition}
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
  fontSize: '$lg',
  fontFamily: '$primary',
  border: 'none',
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.9,
  },
  variants: {
    marginOff: {
      true: {
        margin: 0
      }
    },
    verticalPosition: {
      start: {
        marginTop: '0',
        marginBottom: 'auto',
      },
      center: {
        marginTop: 'auto',
        marginBottom: 'auto',
      },
      end: {
        marginTop: 'auto',
        marginBottom: '0',
      },
    },
    horizontalPosition: {
      start: {
        marginLeft: '0',
        marginRight: 'auto',
      },
      center: {
        marginLeft: 'auto',
        marginRight: 'auto',
      },
      end: {
        marginLeft: 'auto',
        marginRight: '0',
      },
    },
    size: {
      sm: { width: '150px' },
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
        backgroundColor: '$primaryColorLight',
        color: '$textPrimary',
        '&:hover': {
          opacity: 0.8,
        },
      },
      danger: {
        backgroundColor: '$tableRed',
        color: '$background',
        '&:hover': {
          opacity: 0.8,
        },
      },
    },
  },

  '@media (max-width: 768px)': {
    fontSize: '$md',
  },
})

export default CustomButton
