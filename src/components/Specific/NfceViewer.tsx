import React, { useState } from "react";
import { styled } from "@/styles";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { translate } from "@/i18n/translate";
import CustomButton from "@/components/CustomButton";
import GridContentWrapper from "../GridContentWrapper";
import { CancelNfceValidator, CancelNfceValidatorData } from "@/validators/CancelNfceValidator";
import FormContainer from "../FormContainer";
import { useLocale } from "../Contexts/LocaleContext";
import InputField from "../InputField";
import Loading from "../Loading";
import { cancelNfce, ICancelNfce } from "@/http/routes/nfce.routes";
import { toast } from "react-toastify";
import { handleZodErrors } from "@/utils/handleZodErrors";
import { INfce } from "@/interfaces/INfce";

interface NfceViewerProps {
  nfce: INfce;
  orderId: string;
}

const NfceViewer: React.FC<NfceViewerProps> = ({ nfce, orderId }) => {
  const { locale } = useLocale()
  
  const resetCancelNfceFormDataObject: CancelNfceValidatorData = {orderId, xJust: ''}

  const [showCancelNfceModal, setShowCancelNfceModal] = useState<Boolean>(false)
  const [isNfceLoaded, setIsNfceLoaded] = useState(true);

  const [cancelNfceFormData, setCancelNfceFormData] = useState<CancelNfceValidatorData>(resetCancelNfceFormDataObject)
  const [CancelNfceFormErrors, setCancelNfceFormErrors] = useState<{ [key in keyof CancelNfceValidatorData]?: string }>({})
  
  const danfeUrlHomolog = `https://hom.nfe.fazenda.gov.br/Portal/consultaRecaptcha.aspx?tipoConsulta=resumo&tipoConteudo=7PhJ+gAVw2g=`;
  const danfeUrlProd = `https://www.nfe.fazenda.gov.br/Portal/consultaRecaptcha.aspx?tipoConsulta=resumo&tipoConteudo=7PhJ+gAVw2g=`

  const handleCancelNfceFormDataChange = (field: keyof CancelNfceValidatorData) => (value: string) => {
    setCancelNfceFormData((prevData) => ({ ...prevData, [field]: value }));
    setCancelNfceFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleCancelNfceSubmit = async () => {
    setIsNfceLoaded(false)

    try {
      CancelNfceValidator.parse(cancelNfceFormData)

      const entity: ICancelNfce = {
        orderId: cancelNfceFormData?.orderId,
        xJust: cancelNfceFormData?.xJust
      }
      
      await cancelNfce(entity)

      toast.success(translate(locale, TranslationKeysEnum.NFCE_CANCELED_SUCCESS))

      setCancelNfceFormData(resetCancelNfceFormDataObject);
      setShowCancelNfceModal(false);

    } catch (err) {
      handleZodErrors<CancelNfceValidatorData>(locale, err, setCancelNfceFormErrors)
    } finally { setIsNfceLoaded(true) }
  }

  const returnCancelNfceContentModal = () => {
    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.JUSTIFICATION)}
        isModal
        closeModal={() => setShowCancelNfceModal(false)}
        resetDataFunction={() => setCancelNfceFormData(resetCancelNfceFormDataObject)}
      > 
      {!isNfceLoaded ? <LoadingWrapper><Loading size='md'/></LoadingWrapper> : <>
        <InputField
          showLabel={false}
          isTextArea
          maxLength={400}
          value={cancelNfceFormData.xJust || ''}
          onChange={handleCancelNfceFormDataChange('xJust')}
          error={CancelNfceFormErrors.xJust}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.CANCEL)}
          size="max"
          variant="danger"
          onClick={() => handleCancelNfceSubmit()}
        />
      </>}
      </FormContainer>
    );
  }

  return (
    <Container>
      {showCancelNfceModal && returnCancelNfceContentModal()}
      <InfoWrapper>
        <Label>{translate("pt", TranslationKeysEnum.NNF)}:</Label>
        <Value>{nfce.number || ''}</Value>
      </InfoWrapper>
      <InfoWrapper>
        <Label>{translate("pt", TranslationKeysEnum.ACCESS_KEY)}:</Label>
        <Value>{nfce.chNFe || ''}</Value>
      </InfoWrapper>
      <InfoWrapper>
        <Label>{translate("pt", TranslationKeysEnum.PROTOCOL_NUMBER)}:</Label>
        <Value>{nfce.nProt || ''}</Value>
      </InfoWrapper>
      <InfoWrapper>
        <Label>{translate("pt", TranslationKeysEnum.CREATED_AT)}:</Label>
        <Value>{new Date(nfce.createdAt).toLocaleDateString() || ''}</Value>
      </InfoWrapper>
      <ButtonWrapper>
        <GridContentWrapper columnQuantity={2}>
        <CustomButton
          text={translate("pt", TranslationKeysEnum.VIEW_DANFE)}
          variant="primary"
          size="max"
          onClick={() => window.open(process.env.NEXT_PUBLIC_STAGING === 'true' ? danfeUrlHomolog : danfeUrlProd, "_blank")}
        />
        <CustomButton
          text={translate("pt", TranslationKeysEnum.CANCEL_INVOICE)}
          variant="danger"
          size="max"
          onClick={() => setShowCancelNfceModal(true)}
        />
        </GridContentWrapper>
      </ButtonWrapper>
    </Container>
  );
};

const Container = styled("div", {
  display: "flex",
  width: "100%",
  flexDirection: "column",
  gap: "$lg",
  backgroundColor: "$background",
  marginTop: "$xxl"
});

const InfoWrapper = styled("div", {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "$sm 0",
  borderBottom: "1px solid $borderColor",
});

const Label = styled("span", {
  fontWeight: "bold",
  color: "$textPrimary",
});

const Value = styled("span", {
  color: "$textPrimary"
});

const ButtonWrapper = styled("div", {
  display: "flex",
  gap: "$md",
  marginTop: "$lg",
});

const LoadingWrapper = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  height: '300px'
})

export default NfceViewer;