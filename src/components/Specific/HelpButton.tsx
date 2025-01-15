import React, { useEffect, useState } from 'react';
import { styled } from '@/styles';
import { useLocale } from '../Contexts/LocaleContext';
import { translate } from '@/i18n/translate';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ICompany } from '@/interfaces/ICompany';
import FormContainer from '../FormContainer';
import { animations } from '@/styles/animations';
import GridContentWrapper from '../GridContentWrapper';
import InputField from '../InputField';
import CustomButton from '../CustomButton';
import { CreateHelpMailValidator, CreateHelpMailValidatorData } from '@/validators/CreateHelpMailValidator';
import { handleZodErrors } from '@/utils/handleZodErrors';
import { toast } from 'react-toastify';
import { ISendSupportEmail, sendSupportEmail } from '@/http/routes/email.routes';
import Loading from '../Loading';

interface HelpButtonProps {
  companyData: ICompany | undefined
}

const HelpButton: React.FC<HelpButtonProps> = ({ companyData }) => {
  const { locale } = useLocale();

  const createReportTextFormDataResetObject = {text: ''} as CreateHelpMailValidatorData;
  
  const [isLoaded, setIsLoaded] = useState(true);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
  const [createReportTextFormData, setCreateReportTextFormData] = useState<CreateHelpMailValidatorData>(createReportTextFormDataResetObject)
  const [createReportTextFormErrors, setCreateReportTextFormErrors] = useState<{ [key in keyof CreateHelpMailValidatorData]?: string }>({})

  const handlerCloseModal = () => {
    setIsOpenModal(false)
  };

  const handlerOpenModal = (event: React.MouseEvent) => {
    setIsOpenModal(true)
  };

  const handleCreateReportTextFormDataChange = (field: keyof CreateHelpMailValidatorData) => (value: string) => {
    setCreateReportTextFormData((prevData) => ({ ...prevData, [field]: value}));
    setCreateReportTextFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCreateReportTextFormDataSubmit = async () => {
    setIsLoaded(false)
    try {
      CreateHelpMailValidator.parse(createReportTextFormData)

      if (companyData?.id) {
        const entity: ISendSupportEmail = {
          text: createReportTextFormData.text,
        }

        await sendSupportEmail(entity)

        toast.success(translate(locale, TranslationKeysEnum.SUPPORT_EMAIL_SENT_SUCCESSFULLY))
      }

      setCreateReportTextFormData(createReportTextFormDataResetObject);
      setIsOpenModal(false)

    } catch (err) {
      handleZodErrors<CreateHelpMailValidatorData>(locale, err, setCreateReportTextFormErrors)
    } finally {
      setIsLoaded(true)
    }
  }
  
  
  const printModalContent = () => {
    return (
      <FormContainer title={translate(locale, TranslationKeysEnum.SUPPORT_TITLE)} isModal closeModal={handlerCloseModal}>
        {!isLoaded ? <LoadingBox><Loading isLoading={!isLoaded} size='md'/></LoadingBox> : <>
          <InfoText>{translate(locale, TranslationKeysEnum.SUPPORT_INSTRUCTIONS)}</InfoText>
          <InputField
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_ID)}
            disabled
            value={companyData?.id || ''}
            onChange={() => {}}
          />
          <InputField
            label={translate(locale, TranslationKeysEnum.ENTER_YOUR_QUESTION_OR_ISSUE_BELOW)}
            isTextArea
            maxLength={1500}
            value={createReportTextFormData.text || ''}
            onChange={handleCreateReportTextFormDataChange('text')}
            error={createReportTextFormErrors.text}
          />
          <CustomButton
            text={translate(locale, TranslationKeysEnum.SEND)}
            onClick={handleCreateReportTextFormDataSubmit} size='max'
          />
        </>}
      </FormContainer>
    )
  }

  return (
    <StyledHelpButton onMouseDown={handlerOpenModal}>
      {isOpenModal && printModalContent()}
      <PrintIcon src={'/images/sendMailIcon.png'}/>
    </StyledHelpButton>
  );
};

const StyledHelpButton = styled('div', {
  display: 'flex',
  position: 'absolute',
  bottom: '15px',
  right: '15px',
  backgroundColor: '$background',
  boxShadow: '$light',
  width: '60px',
  height: '60px',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '$rounded',
  cursor: 'pointer',
  '&:hover': {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  '&:not(:hover)': {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const LoadingBox = styled('div', {
  display: 'flex',
  height: '300px',
  alignContent: 'center'
});

const InfoText = styled('span', {
  width: '100%',
  fontFamily: '$primary',
  fontSize: '$lg',
  whiteSpace: 'pre-line',
});

const PrintIcon = styled('img', {
  width: '40px',
  height: '40px',
});

export default HelpButton