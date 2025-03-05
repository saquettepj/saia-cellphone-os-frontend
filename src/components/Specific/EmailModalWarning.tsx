import React, { useEffect, useState } from 'react';
import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import { useLocale } from '../Contexts/LocaleContext';
import { translate } from '@/i18n/translate';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import InputField from '../InputField';
import CustomButton from '../CustomButton';
import { useEmailConfirmationRequested } from '../Contexts/EmailConfirmationRequestedContext';
import { EmailConfirmationValidator, EmailConfirmationValidatorData } from '@/validators/EmailConfirmationValidator';
import { handleZodErrors } from '@/utils/handleZodErrors';
import { toast } from 'react-toastify';
import { emailConfirmation, IEmailConfirmation } from '@/http/routes/email.routes';

interface EmailModalWarningProps {
}

const EmailModalWarning: React.FC<EmailModalWarningProps> = ({}) => {
  const { setEmailConfirmationRequested } = useEmailConfirmationRequested()
  const { locale } = useLocale();
  
  const [emailConfirmationFormData, setEmailConfirmationFormData] = useState<EmailConfirmationValidatorData>({emailConfirmationCode: 0})
  const [emailConfirmationFormErrors, setEmailConfirmationFormErrors] = useState<{ [key in keyof EmailConfirmationValidatorData]?: string }>({})
  const [isMobile, setIsMobile] = useState(false);
    
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleEmailConfirmationFormData = (field: keyof EmailConfirmationValidatorData) => (value: number) => {
    setEmailConfirmationFormData((prevData) => ({ ...prevData, [field]: value}));
    setEmailConfirmationFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };
  
  const handlerCloseModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEmailConfirmationRequested(TranslationKeysEnum.FALSE_LABEL)
  };

  const handleEmailConfirmationSubmit = async () => {
    try {
      EmailConfirmationValidator.parse(emailConfirmationFormData)

      const entity: IEmailConfirmation = {
        emailConfirmationCode: emailConfirmationFormData.emailConfirmationCode,
      }

      await emailConfirmation(entity)

      toast.success(translate(locale, TranslationKeysEnum.EMAIL_CONFIRMATION_SUCCESS))
      setEmailConfirmationRequested(TranslationKeysEnum.FALSE_LABEL)

    } catch (error) {
      handleZodErrors<EmailConfirmationValidatorData>(locale, error, setEmailConfirmationFormErrors)
    }
  }

  return (
    <StyledEmailModalWarning onMouseDown={(e) => e.stopPropagation()}>
      <CloseButton onMouseDown={handlerCloseModal}>
        <img src={'/images/cancelRedBlackIcon.png'} alt="Close" />
      </CloseButton>
      <FormTitle>{translate(locale, TranslationKeysEnum.CONFIRM_CODE_EMAIL)}</FormTitle>
      <InputField
        placeholder={translate(locale, TranslationKeysEnum.ENTER_CODE_HERE)}
        allowNumbersOnly
        maxLength={8}
        transparent
        marginOff
        value={emailConfirmationFormData.emailConfirmationCode || ''}
        onChange={(value) => handleEmailConfirmationFormData('emailConfirmationCode')(Number(value))}
        error={emailConfirmationFormErrors.emailConfirmationCode}
        noMessageError
      />
      <ScaleDownWrapper>
        <CustomButton marginOff size={isMobile ? 'max' : 'sm'} text={translate(locale, TranslationKeysEnum.CONFIRM)} onClick={handleEmailConfirmationSubmit}/>
      </ScaleDownWrapper>
    </StyledEmailModalWarning>
  );
};

const StyledEmailModalWarning = styled('div', {
  display: 'flex',
  flexDirection: 'row',
  position: 'absolute',
  marginLeft: 'calc(50% - 550px)',
  fontFamily: '$primary',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '$sm',
  marginTop: '90px',
  borderRadius: '$lg',
  backgroundColor: '$tableYellow',
  boxShadow: `$light`,
  width: '1100px',
  height: '85px',
  padding: '$md $xxl',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,
  zIndex: 9999,
  pointerEvents: 'auto',

  '@media (max-width: 768px)': {
    flexDirection: 'column',
    justifyContent: 'center',
    height: '250px',
    width: '400px',
    marginLeft: 'calc(50% - 200px)',
    padding: '$xxl $xl',
  },
});

const ScaleDownWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  transform: 'scale(0.9)',
  marginRight: '$md',

  '@media (max-width: 768px)': {
    width: '100%',
    marginRight: '0',
    transform: 'scale(1)',
  },
});

const CloseButton = styled('button', {
  position: 'absolute',
  top: '$sm',
  right: '$sm',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  padding: 0,

  img: {
    width: '30px',
    height: '30px',
  },

  '&:hover': {
    opacity: 0.7,
  },
});

const FormTitle = styled('h1', {
  minWidth: '60%',
  whiteSpace: 'nowrap',
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  alignSelf: 'center',
  fontWeight: 600,
  fontSize: '$xl',
  fontFamily: '$primary',

  '@media (max-width: 768px)': {
    fontSize: '$lg',
    whiteSpace: 'unset',
  },
});

export default EmailModalWarning;
