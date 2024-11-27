import React, { useState } from 'react';
import { styled } from '@/styles';
import ErrorText from './ErrorText';

interface InputFieldProps {
  label?: string;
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
  allowNumbersOnly?: boolean;
  disableCopyPaste?: boolean;
  maxLength?: number;
}

const InputField: React.FC<InputFieldProps> = ({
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
  allowNumbersOnly = false,
  disableCopyPaste = false,
  maxLength,
  mask
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const applyMask = (value: string, mask: string): string => {
    let maskedValue = '';
    let valueIndex = 0;
  
    for (const char of mask) {
      if (valueIndex >= value.length) break;
  
      if (char === 'x') {
        maskedValue += value[valueIndex++];
      } else {
        maskedValue += char;
      }
    }
  
    return maskedValue;
  };

  const calculateMaxLengthWithMask = (maxLength: number, mask?: string): number => {
    if (!mask) return maxLength;
  
    const specialCharactersCount = mask.replace(/x/g, '').length;
  
    return maxLength + specialCharactersCount;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    if (allowNumbersOnly) {
      inputValue = inputValue.replace(/[^0-9]/g, '');
    }

    onChange(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      disableCopyPaste &&
      (e.ctrlKey || e.metaKey) &&
      (e.key === 'c' || e.key === 'v')
    ) {
      e.preventDefault();
    }
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const displayedValue = mask ? applyMask(String(value), mask) : String(value);

  const effectiveMaxLength = maxLength
  ? calculateMaxLengthWithMask(maxLength, mask)
  : undefined;

  return (
    <InputWrapper disabled={disabled}>
      <InputRow>
        {showLabel && label && <InputLabel>{label}</InputLabel>}
        {linkedLabelText && onLinkedLabelClick && (
          <LinkedLabel onClick={onLinkedLabelClick}>
            {linkedLabelText}
          </LinkedLabel>
        )}
      </InputRow>
      <InputRow>
        <StyledInput
          type={inputType}
          placeholder={placeholder}
          value={displayedValue}
          disabled={disabled}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          maxLength={effectiveMaxLength}
          error={!!error}
        />
        {type === 'password' && (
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
      {error && <ErrorText text={error} />}
    </InputWrapper>
  );
};

const InputWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$xxl',
  width: '100%',
  variants: {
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
  marginBottom: '$xs',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
});

const InputRow = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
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
  flexGrow: 1,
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
});

const LinkedLabel = styled('a', {
  float: 'right',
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
