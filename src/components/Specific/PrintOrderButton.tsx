import React, { useEffect, useState } from 'react';
import { styled } from '@/styles';
import { useLocale } from '../Contexts/LocaleContext';
import { translate } from '@/i18n/translate';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ICompany } from '@/interfaces/ICompany';
import FormContainer from '../FormContainer';
import { animations } from '@/styles/animations';
import SelectField from '../SelectField';
import { generateOptionsDataWithLabel } from '@/utils/generateOptionsDataWithLabel';
import GridContentWrapper from '../GridContentWrapper';
import InputField from '../InputField';
import CheckboxWithLabel from '../CheckboxWithLabel';
import CustomButton from '../CustomButton';
import { generateOrderHtml } from '@/utils/print/generateOrderHtml';

interface PrintOrderButtonProps {
  companyData: ICompany
  externalOrderId?: string
  resetExternalOrderId?: () => void
}

const PrintOrderButton: React.FC<PrintOrderButtonProps> = ({ companyData, externalOrderId, resetExternalOrderId }) => {
  const { locale } = useLocale();
  
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
  const [copyQuantity, setCopyQuantity] = useState<number>(0)
  const [selectedOrderId, setSelectedOrderId] = useState<string | undefined>()
  const [selectedOrderIdError, setSelectedOrderIdError] = useState<string | undefined>()
  const [withNfe, setWithNfe] = useState<boolean>(false)
  const [withTerms, setWithTerms] = useState<boolean>(false)

  useEffect(() => {
    if (externalOrderId) {
      setSelectedOrderId(externalOrderId);
      setIsOpenModal(true);
    }
  }, [externalOrderId]);
  
  const handlerCloseModal = () => {
    !!resetExternalOrderId && resetExternalOrderId()
    setSelectedOrderId(undefined)
    setSelectedOrderIdError(undefined)
    setIsOpenModal(false)
  };

  const handlerOpenModal = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsOpenModal(true)
  };

  const submitPrint = () => {
    if (!selectedOrderId) {
      setSelectedOrderIdError(translate(locale, TranslationKeysEnum.VALIDATION_NUMBER_REQUIRED));
      return;
    }
  
    const orderData = companyData.orders?.find(order => order.id === selectedOrderId);
    const orderClient = companyData.clients?.find(client => client.id === orderData?.clientId);
  
    if (orderData && companyData && companyData.address && orderClient) {
      const company = {
        CNPJ: companyData.CNPJ,
        email: companyData.email,
        name: companyData.name,
        address: {
          country: companyData.address.country,
          city: companyData.address.city,
          state: companyData.address.state,
          neighborhood: companyData.address.neighborhood,
          street: companyData.address.street,
          streetNumber: companyData.address.streetNumber,
          zipCode: companyData.address.zipCode,
        },
        companyTerms: companyData.companyTerms || '',
      };
  
      const client = {
        name: orderClient.name,
        CPF: orderClient.CPF,
        email: orderClient.email,
        phone: orderClient.phone || translate(locale, TranslationKeysEnum.NOT_AVAILABLE),
      };
  
      const copies = Math.max(copyQuantity, 1);
      let fullHtmlContent = '';
  
      for (let i = 0; i < copies; i++) {
        fullHtmlContent += generateOrderHtml(orderData, company, client, locale, withNfe, withTerms);
  
        if (i < copies - 1) {
          fullHtmlContent += '<div style="page-break-after: always; height: 0; margin: 0; padding: 0; visibility: hidden;"></div>';
        }
      }
      
      const printWindow = window.open(``, "_blank", "width=800,height=600");
  
      if (printWindow) {
        printWindow.document.open();
        printWindow.document.write(fullHtmlContent);
        printWindow.document.close();
        printWindow.print();
        printWindow.close();
      }
    }
  };
  
  
  const printModalContent = () => {
    const orderOptions = generateOptionsDataWithLabel(companyData.orders || [], 'number', 'id')

    return (
      <FormContainer title={translate(locale, TranslationKeysEnum.PRINT_PANEL)} isModal closeModal={handlerCloseModal}>
        <GridContentWrapper columnQuantity={2}>
          <SelectField
            label={translate(locale, TranslationKeysEnum.ORDER_NUMBER)}
            disabled={!!externalOrderId}
            searchActivated
            showPartialValue
            options={orderOptions}
            value={selectedOrderId || ''}
            onChange={value => {setSelectedOrderId(value as string); setSelectedOrderIdError(undefined)}}
            error={selectedOrderIdError}
          />
          <InputField
            label={translate(locale, TranslationKeysEnum.NUMBER_OF_COPIES)}
            allowNumbersOnly
            maxLength={1}
            value={copyQuantity || ''}
            onChange={value => setCopyQuantity(Number(value))}
          />
        </GridContentWrapper>
        <CheckboxWithLabel label={translate(locale, TranslationKeysEnum.WITH_INVOICE)} checked={withNfe} onChange={setWithNfe} align='start' marginTop='xxl'/>
        <CheckboxWithLabel label={translate(locale, TranslationKeysEnum.WITH_RESPONSIBILITY_TERMS)} checked={withTerms} onChange={setWithTerms} align='start' marginTop='xxl'/>
        <CustomButton text={translate(locale, TranslationKeysEnum.PRINT)} onClick={submitPrint} size='max'/>
      </FormContainer>
    )
  }

  return (
    <StyledPrintOrderButton onMouseDown={handlerOpenModal}>
      {isOpenModal && printModalContent()}
      <PrintIcon src={'/images/printIcon.png'}/>
    </StyledPrintOrderButton>
  );
};

const StyledPrintOrderButton = styled('div', {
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

const PrintIcon = styled('img', {
  width: '40px',
  height: '40px',
});

export default PrintOrderButton