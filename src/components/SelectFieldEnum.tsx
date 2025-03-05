import React, { useRef, useState } from 'react';
import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import ErrorText from './ErrorText';
import { translate } from '@/i18n/translate';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { useLocale } from './Contexts/LocaleContext';

interface SelectFieldEnumProps<TEnum> {
  label?: string;
  marginOff?: boolean
  enumObject: TEnum;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  linkedLabelText?: string;
  onLinkedLabelClick?: () => void;
  
  value: keyof TEnum | string;
  onChange: (value: keyof TEnum) => void;
  error?: string;
  showPartialValue?: boolean;
  searchActivated?: boolean;
}

const SelectFieldEnum = <TEnum extends Record<string, string>>({
  label,
  marginOff,
  enumObject,
  placeholder = '',
  searchPlaceholder = '',
  disabled = false,
  linkedLabelText,
  onLinkedLabelClick,
  value,
  onChange,
  error,
  showPartialValue = false,
  searchActivated = false,
}: SelectFieldEnumProps<TEnum>) => {
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const selectRef = useRef<HTMLDivElement>(null);

  const options = Object.entries(enumObject).map(([key, enumValue]) => ({
    value: enumValue,
    label: translate(locale, enumValue as TranslationKeysEnum) || '',
  }));

  const selectedOption = options.find((option) => option.value === value);
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOptionClick = (option: { value: string; label: string }) => {
    if (!disabled) {
      onChange(option.value as keyof TEnum);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev)
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!selectRef.current?.contains(e.relatedTarget as Node)) {
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <SelectWrapper
      disabled={disabled}
      marginOff={marginOff}
      ref={selectRef}
      onBlur={handleBlur}
      onClick={!disabled ? () => setIsOpen(true) : () => {}}
      tabIndex={0}
    >
      <InputRow>
        {label && <InputLabel>{label}</InputLabel>}
        {}
        {linkedLabelText && onLinkedLabelClick && (
          <LinkedLabel onClick={onLinkedLabelClick}>{linkedLabelText}</LinkedLabel>
        )}
      </InputRow>
      <SelectBox disabled={disabled} error={!!error} onClick={toggleDropdown}>
        {searchActivated && isOpen ? (
          <SearchInput
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={searchPlaceholder || placeholder}
            autoFocus
          />
        ) : (
          <SelectText>{selectedOption?.label || placeholder}</SelectText>
        )}
        <ArrowIcon src={'/images/arrowDown.png'} isOpen={isOpen} alt="Toggle icon" />
      </SelectBox>
      {isOpen && (
        <DropdownBox>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <DropdownItem
                key={option.value}
                isSelected={option.value === value}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleOptionClick(option);
                }}
              >
                {option.label}
                {showPartialValue && (
                  <PartialValue isSelected={option.value === value}>
                    {option.value.toString().slice(0, 6)}...
                  </PartialValue>
                )}
              </DropdownItem>
            ))
          ) : (
            <NoOptionsMessage>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NoOptionsMessage>
          )}
        </DropdownBox>
      )}
      {error && <ErrorText text={error} />}
    </SelectWrapper>
  );
};

const SelectWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '$xxl',
  width: '100%',
  position: 'relative',
  fontFamily: '$primary',
  variants: {
    marginOff: {
      true: {
        margin: 'unset'
      }
    },
    disabled: {
      true: { opacity: 0.6, cursor: 'not-allowed' },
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

  '@media (max-width: 768px)': {
    fontSize: '$md',
  },
})

const InputRow = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
})

const SelectBox = styled('div', {
  borderRadius: '$md',
  backgroundColor: '$subtleBackground',
  color: '$textSecondary',
  padding: '$md $lg',
  fontWeight: 600,
  fontSize: '$md',
  border: '1px solid $borderColor',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  cursor: 'pointer',
  variants: {
    disabled: {
      true: { cursor: 'not-allowed' },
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

const SelectText = styled('span', {
  flexGrow: 0,
  width: '100%',
  textAlign: 'left',
});

const SearchInput = styled('input', {
  flexGrow: 0,
  width: '100%',
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  color: '$textPrimary',
  fontSize: '$md',
  fontFamily: '$primary',

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const ArrowIcon = styled('img', {
  width: '18px',
  height: '18px',
  transition: 'transform 0.3s ease',
  animation: `${animations.flip} 0.3s ease`,
  variants: {
    isOpen: {
      true: { transform: 'rotate(180deg)' },
    },
  },
});

const DropdownBox = styled('div', {
  position: 'absolute',
  top: '100%',
  left: 0,
  right: 0,
  backgroundColor: '$subtleBackground',
  opacity: 0.94,
  borderRadius: '$md',
  boxShadow: '$light',
  zIndex: 1,
  marginTop: '$xs',
  maxHeight: '200px',
  overflowY: 'auto',
  animation: `${animations.fadeInDown} 0.3s ease`,
});

const DropdownItem = styled('div', {
  padding: '$md $lg',
  color: '$textPrimary',
  textAlign: 'left',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: '$primaryColorLight',
  },
  variants: {
    isSelected: {
      true: {
        backgroundColor: '$primaryColor',
        color: '$background',
        '&:hover': {
          backgroundColor: '$primaryColor',
        },
      },
    },
  },
});

const NoOptionsMessage = styled('div', {
  fontFamily: '$primary',
  padding: '$md $lg',
  color: '$textSecondary',
  textAlign: 'center',
  fontSize: '$sm',
});

const PartialValue = styled('span', {
  marginLeft: '$sm',
  color: '$textSecondary',
  fontSize: '$sm',
  opacity: 0.7,
  position: 'relative',
  maskImage: 'linear-gradient(to left, transparent, black 50%)',
  WebkitMaskImage: 'linear-gradient(to left, transparent, black 50%)',
  variants: {
    isSelected: {
      true: {
        color: '$background',
      },
    },
  },
});

const LinkedLabel = styled('a', {
  color: '$linkColor',
  fontWeight: 600,
  cursor: 'pointer',
  textDecoration: 'none',
  '&:hover': {
    textDecoration: 'underline',
  },
});

export default SelectFieldEnum;
