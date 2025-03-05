import React, { useState } from 'react';
import { styled } from '@/styles';
import ErrorText from './ErrorText';
import { animations } from '@/styles/animations';
import { toBackendDateISO, toFrontDateISO } from '@/utils/formatDate';

interface InputFieldProps {
  marginOff?: boolean;
  label?: string;
  labelButtonIcon?: {
    function?: () => void
    modalContent?: (closeModal: () => void) => React.ReactNode
    iconPath: string
  }
  transparent?: boolean;
  placeholder?: string;
  type?: string;
  showLabel?: boolean;
  disabled?: boolean;
  linkedLabelText?: string;
  onLinkedLabelClick?: () => void;
  value: string | number;
  mask?: string; // 'xx-xxxx.xxxx%xx'
  onChange: (value: string) => void;
  error?: string;
  noMessageError?: boolean;
  allowNumbersOnly?: boolean;
  isFloatNumber?: boolean;
  currency?: boolean;
  endSymbol?: string;
  disableCopyPaste?: boolean;
  maxLength?: number;
  isTextArea?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  marginOff,
  label,
  placeholder = '',
  type = 'text',
  showLabel = true,
  disabled = false,
  linkedLabelText,
  onLinkedLabelClick,
  value,
  onChange,
  error,
  noMessageError = false,
  allowNumbersOnly = false,
  isFloatNumber = false,
  currency = false,
  disableCopyPaste = false,
  maxLength,
  mask,
  isTextArea = false,
  labelButtonIcon,
  endSymbol,
  transparent = false
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLabelModalOpen, setIsLabelModalOpen] = useState(false);

  const openLabelModal = (event: React.MouseEvent) => {
      event.stopPropagation();
      setIsLabelModalOpen(true);
    };
  
    const closeLabelModal = () => {
      setIsLabelModalOpen(false)
    };

    const formatDateInput = (inputValue: string): string => {
      inputValue = inputValue.replace(/[^0-9]/g, '');
    
      if (inputValue.length > 8) {
        inputValue = inputValue.slice(0, 8);
      }
    
      if (inputValue.length >= 2) {
        const day = parseInt(inputValue.slice(0, 2), 10);
        const correctedDay = Math.min(day, 31);
        inputValue = `${correctedDay.toString().padStart(2, '0')}${inputValue.slice(2)}`;
      }
    
      if (inputValue.length >= 4) {
        const month = parseInt(inputValue.slice(2, 4), 10);
        const correctedMonth = Math.min(month, 12)
        inputValue = `${inputValue.slice(0, 2)}${correctedMonth.toString().padStart(2, '0')}${inputValue.slice(4)}`;
      }
    
      if (inputValue.length === 8) {
        const day = parseInt(inputValue.slice(0, 2), 10);
        const month = parseInt(inputValue.slice(2, 4), 10);
        let year = parseInt(inputValue.slice(4, 8), 10);
    
        const daysInMonth = new Date(year, month, 0).getDate();
        if (day > daysInMonth) {
          inputValue = `${daysInMonth.toString().padStart(2, '0')}${inputValue.slice(2)}`;
        }
    
        const currentYear = new Date().getFullYear();
        year = Math.max(1900, Math.min(year, currentYear + 1));
        inputValue = `${inputValue.slice(0, 4)}${year}`;
      }
    
      if (inputValue.length === 8) {
        inputValue = toBackendDateISO(inputValue) || '';
      }
    
      return inputValue;
    };
  

  const applyMask = (value: string, mask: string): string => {
    let maskedValue = '';
    let valueIndex = 0;

    for (let i = 0; i < mask.length; i++) {
      const char = mask[i];
      if (char === 'x' && valueIndex < value.length) {
        maskedValue += value[valueIndex++];
      } else if (char === 'x' && valueIndex >= value.length) {
        break;
      } else {
        maskedValue += char;
      }
    }

    return maskedValue.replace(/[^a-zA-Z0-9]*$/, '');
  };

  const calculateMaxLengthWithMask = (maxLength: number, mask?: string): number => {
    if (!mask) return maxLength;
    const specialCharactersCount = mask.replace(/x/g, '').length;
    return maxLength + specialCharactersCount;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let inputValue = e.target.value;

    if (type === 'date') {
      inputValue = formatDateInput(inputValue);
    } else {
      if (allowNumbersOnly) {
        inputValue = inputValue.replace(/[^0-9]/g, '');
      }

      if (currency || isFloatNumber) {
        if (inputValue !== '') {
          const numericValue = parseFloat(inputValue.replace(/[^\d]/g, ''));
          inputValue = !isNaN(numericValue) ? (numericValue / 100).toFixed(2) : '';
        }
      }

      if (maxLength && inputValue.length > maxLength) {
        inputValue = inputValue.slice(0, maxLength);
      }
    }

    onChange(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (
      (disableCopyPaste) &&
      (e.ctrlKey || e.metaKey) &&
      (e.key === 'c' || e.key === 'v')
    ) {
      e.preventDefault();
    }
  };

  const getDisplayValue = (): string => {
    if (type === 'date') {
      return typeof value === 'string' && value.includes('T')
        ? applyMask(toFrontDateISO(value), 'xx/xx/xxxx')
        : applyMask(String(value), 'xx/xx/xxxx')
    }

    if (currency) {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(Number(value) || 0);
    }

    if (isFloatNumber) {
      return !isNaN(Number(value)) ? Number(value).toFixed(2) : "0.00";
    }

    if (mask && value) {
      return applyMask(String(value), mask);
    }

    return String(value);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;
  const displayedValue = getDisplayValue();
  const effectiveMaxLength = !!maxLength
    ? calculateMaxLengthWithMask(maxLength, mask)
    : !!allowNumbersOnly && !maxLength
    ? 15
    : !!currency && !maxLength
    ? 15
    : undefined;

  return (
    <>
      {labelButtonIcon && labelButtonIcon.modalContent && isLabelModalOpen && labelButtonIcon.modalContent(closeLabelModal)}
      <InputWrapper
        disabled={disabled}
        marginOff={marginOff}
      >
        <InputRow>
          {showLabel && label && <InputLabel>{label}</InputLabel>}
          {labelButtonIcon && (
            <LabelButtonIcon
              src={labelButtonIcon.iconPath}
              alt="Label Button Icon"
              onMouseDown={(e) => {
                e.stopPropagation();
                if (labelButtonIcon.function) {
                  labelButtonIcon.function();
                } else if (labelButtonIcon.modalContent) {
                  openLabelModal(e);
                }
              }}
            />
          )}
          {linkedLabelText && onLinkedLabelClick && (
            <LinkedLabel onClick={onLinkedLabelClick}>
              {linkedLabelText}
            </LinkedLabel>
          )}
        </InputRow>
        <InputRow>
          {isTextArea ? (
            <StyledTextArea
              placeholder={placeholder}
              value={displayedValue}
              disabled={disabled}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              maxLength={effectiveMaxLength}
              error={!!error}
            />
          ) : (
            <StyledInput
              type={inputType !== 'date' ? inputType : undefined}
              placeholder={type === 'date' ? 'dd/mm/aaaa' : placeholder}
              value={displayedValue}
              disabled={disabled}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              maxLength={effectiveMaxLength}
              error={!!error}
              transparent={transparent}
            />
          )}
          {endSymbol && <Symbol>{endSymbol}</Symbol>}
          {type === 'password' && !isTextArea && (
            <ToggleVisibilityButton
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={disabled}
            >
              <img
                src={showPassword ? '/images/openEyeIcon.png' : '/images/closeEyeIcon.png'}
                alt={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  width: '20px',
                  height: '20px',
                }}
              />
            </ToggleVisibilityButton>
          )}
        </InputRow>
        {error && !noMessageError && <ErrorText text={error} />}
      </InputWrapper>
    </>
  );
};

const InputWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$xxl',
  width: '100%',
  variants: {
    marginOff: {
      true: {
        margin: 'unset',
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
      },
    },
  },
});

const InputLabel = styled('label', {
  color: '$textPrimary',
  opacity: '80%',
  letterSpacing: '-0.06px',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',

  '@media (max-width: 768px)': {
    fontSize: '$md',
  },
});

const LabelButtonIcon = styled('img', {
  display: 'flex',
  marginLeft: '$xs',
  marginRight: 'auto',
  alignSelf: 'center',
  width: '20px',
  height: '20px',
  cursor: 'pointer',
  pointerEvents: 'all',
  '&:hover': {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  '&:not(:hover)': {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const InputRow = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '$xs',
  position: 'relative',
});

const StyledInput = styled('input', {
  borderRadius: '$md',
  outlineStyle: 'none',
  backgroundColor: '$subtleBackground',
  color: '$textSecondary',
  letterSpacing: '-0.06px',
  padding: '$md $lg',
  fontWeight: 600,
  fontSize: '$md',
  fontFamily: '$primary',
  border: '1px solid $borderColor',
  flexGrow: 0,
  width: '100%',
  '&::placeholder': {
    color: '$mutedText',
  },
  variants: {
    disabled: {
      true: {
        cursor: 'not-allowed',
      },
    },
    error: {
      true: {
        borderColor: '$error',
      },
    },
    transparent: {
      true: {
        backgroundColor: '$subtleTransparentBackground'
      }
    }
  },

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const Symbol = styled('span', {
  position: 'absolute',
  right: '$lg',
  color: '$textSecondary',
  pointerEvents: 'none',
  fontSize: '$md',
  fontWeight: 600,

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const StyledTextArea = styled('textarea', {
  borderRadius: '$md',
  outlineStyle: 'none',
  backgroundColor: '$subtleBackground',
  color: '$textSecondary',
  letterSpacing: '-0.06px',
  padding: '$md $lg',
  fontWeight: 600,
  fontSize: '$md',
  fontFamily: '$primary',
  border: '1px solid $borderColor',
  flexGrow: 1,
  resize: 'vertical',
  minHeight: '100px',
  '&::placeholder': {
    color: '$mutedText',
  },
  variants: {
    disabled: {
      true: {
        cursor: 'not-allowed',
      },
    },
    error: {
      true: {
        borderColor: '$error',
      },
    },
  },

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const LinkedLabel = styled('a', {
  float: 'right',
  fontSize: '$md',
  right: '10px',
  transform: 'translateY(-50%)',
  color: '$linkColor',
  fontFamily: '$primary',
  fontWeight: 600,
  cursor: 'pointer',
  textDecoration: 'none',
  '&:hover': {
    textDecoration: 'underline',
  },

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const ToggleVisibilityButton = styled('button', {
  position: 'absolute',
  right: '$md',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:disabled': {
    cursor: 'not-allowed',
    opacity: 0.5,
  },
});

export default InputField;
