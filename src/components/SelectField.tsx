import React, { useRef, useState } from 'react'
import { styled } from '@/styles'
import { animations } from '@/styles/animations'
import ErrorText from './ErrorText'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { useLocale } from './Contexts/LocaleContext'

export interface SelectOption {
  value: string | number
  label: string
  searchValues?: (string | number)[]
}

interface SelectFieldProps {
  label?: string
  labelButtonIcon?: {
    modalContent: (closeModal: () => void) => React.ReactNode
    iconPath: string
  }
  inputButtonIcon?: {
    modalContent: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode
    iconPath: string
  }
  marginOff?: boolean
  options: SelectOption[] | undefined
  clearOption?: boolean
  placeholder?: string
  searchPlaceholder?: string
  disabled?: boolean
  linkedLabelText?: string
  onLinkedLabelClick?: () => void
  value: string | number
  onChange: (value: string | number | undefined) => void
  error?: string
  showPartialValue?: boolean
  searchActivated?: boolean
}

const SelectField: React.FC<SelectFieldProps> = ({
  marginOff,
  label,
  options = [],
  clearOption = false,
  placeholder = '',
  disabled = false,
  linkedLabelText,
  onLinkedLabelClick,
  labelButtonIcon,
  inputButtonIcon,
  value,
  onChange,
  error,
  showPartialValue = false,
  searchActivated = false,
}) => {
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [isLabelModalOpen, setIsLabelModalOpen] = useState(false);
  const [isInputModalOpen, setIsInputModalOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null)

  const openLabelModal = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsLabelModalOpen(true);
    setIsOpen(false);
  };

  const closeLabelModal = () => {
    setIsLabelModalOpen(false)
  };

  const openInputModal = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsInputModalOpen(true);
    setIsOpen(false);
  };

  const closeInputModal = () => {
    setIsInputModalOpen(false)
  };

  const handleClearSelection = () => {
    if (!disabled) {
      onChange(undefined);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  const selectedOption = options.find((option) => option.value === value)

  const filteredOptions = options.filter((option) => {
    const searchTermLower = searchTerm.toString().toLowerCase();
    return (
      option.label.toString().toLowerCase().includes(searchTermLower) ||
      (option.searchValues?.some((searchValue) =>
        searchValue.toString().toLowerCase().includes(searchTermLower)
      ) ?? false)
    );
  });
  
  
  const handleOptionClick = (option: SelectOption) => {
    if (!disabled) {
      onChange(option.value)
      setIsOpen(false)
      setSearchTerm('')
    }
  }

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev)
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!selectRef.current?.contains(e.relatedTarget as Node)) {
      setIsOpen(false)
      setSearchTerm('')
    }
  }

  return (
    <>
      {labelButtonIcon && labelButtonIcon.modalContent && isLabelModalOpen && labelButtonIcon.modalContent(closeLabelModal)}
      {inputButtonIcon && inputButtonIcon.modalContent && isInputModalOpen && inputButtonIcon.modalContent(closeInputModal)}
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
          {labelButtonIcon && (<LabelButtonIcon src={labelButtonIcon.iconPath} alt="Select Button Icon" onMouseDown={openLabelModal} />)}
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
              placeholder={!!searchActivated ? translate(locale, TranslationKeysEnum.SEARCH_PLACEHOLDER) : placeholder}
              autoFocus
            />
          ) : (
            <>
              <SelectText>{selectedOption?.label || placeholder}</SelectText>
              {inputButtonIcon && selectedOption && (<InputButtonIcon src={inputButtonIcon.iconPath} alt="Select Button Icon" onMouseDown={openInputModal} />)}
            </>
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
                    e.preventDefault()
                    handleOptionClick(option)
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
            {clearOption && (
            <DropdownItem
              key="clear-option"
              isSelected={false}
              onMouseDown={(e) => {
                e.preventDefault();
                handleClearSelection();
              }}
            >
              {translate(locale, TranslationKeysEnum.CLEAR_SELECTION)}
            </DropdownItem>
            )}
          </DropdownBox>
        )}
        {error && <ErrorText text={error} />}
      </SelectWrapper>
    </>
  )
}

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
})

const InputRow = styled('div', {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '$xs',
  justifyContent: 'space-between',
})

const InputLabel = styled('label', {
  color: '$textPrimary',
  opacity: '80%',
  letterSpacing: '-0.06px',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',

  '@lg': {
    fontSize: '$md',
  },
})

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

  '@lg': {
    marginTop: '-5px',
    width: '25px',
    height: '25px',
  },
});

const InputButtonIcon = styled('img', {
  display: 'flex',
  marginTop: '-5px',
  marginLeft: '$xs',
  marginRight: 'auto',
  alignSelf: 'center',
  width: '18px',
  height: '18px',
  cursor: 'pointer',
  pointerEvents: 'all',
  '&:hover': {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  '&:not(:hover)': {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },

  '@lg': {
    width: '25px',
    height: '25px',
  },
});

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

  '@lg': {
    fontSize: '$sm',
  },
})

const SelectText = styled('span', {
  flexGrow: 0,
  maxWidth: '340px',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
})

const SearchInput = styled('input', {
  flexGrow: 0,
  width: '100%',
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  color: '$textPrimary',
  fontSize: '$md',
  fontFamily: '$primary',

  '@lg': {
    fontSize: '$sm',
  },
})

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
})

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
})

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
})

const NoOptionsMessage = styled('div', {
  fontFamily: '$primary',
  padding: '$md $lg',
  color: '$textSecondary',
  textAlign: 'center',
  fontSize: '$sm',
})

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
})

const LinkedLabel = styled('a', {
  color: '$linkColor',
  fontWeight: 600,
  cursor: 'pointer',
  textDecoration: 'none',
  '&:hover': {
    textDecoration: 'underline',
  },
})

export default SelectField
