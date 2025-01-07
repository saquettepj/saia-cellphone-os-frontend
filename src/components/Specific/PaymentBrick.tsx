"use client";

import React, { useEffect, useState } from "react";
import { styled } from "@/styles";
import { returnPaymentCustomization } from "@/utils/returnPaymentCustomization";
import { IPaymentBrickCustomization } from "@mercadopago/sdk-react/esm/bricks/payment/type";
import { ILocale, translate } from "@/i18n/translate";
import { toast } from "react-toastify";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

interface IPaymentBrickProps {
  locale: ILocale;
  companyId?: string;
  amount: number;
  customization?: IPaymentBrickCustomization;
  onSubmit?: (data: { selectedPaymentMethod: string; formData: any }) => Promise<void>;
  onError?: (error: any) => void;
  onReady?: () => void;
}

const PaymentBrick: React.FC<IPaymentBrickProps> = ({
  locale,
  companyId,
  amount,
  customization = returnPaymentCustomization(),
  onSubmit = () => Promise.resolve(),
  onError = (error) => console.error(error),
  onReady = () => {},
}) => {

  useEffect(() => {
    const loadMercadoPagoScript = () => {
      return new Promise<void>((resolve, reject) => {
        const existingScript = document.querySelector(
          'script[src="https://sdk.mercadopago.com/js/v2"]'
        );

        if (existingScript) {
          resolve();
          return;
        }

        const script = document.createElement("script");
        script.src = "https://sdk.mercadopago.com/js/v2";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error("Failed to load MercadoPago script"));
        document.body.appendChild(script);
      });
    };

    const renderPaymentBrick = async () => {
      try {
        await loadMercadoPagoScript();

        const mp = new (window as any).MercadoPago(
          process.env.NEXT_PUBLIC_MERCADO_PAGO_KEY || "",
          { locale: locale === "en" ? "en-US" : "pt-BR" }
        );

        const bricksBuilder = mp.bricks();

        const settings = {
          initialization: {
            amount,
            preferenceId: companyId,
          },
          customization,
          callbacks: {
            onReady,
            onSubmit,
            onError,
          },
        };

        await bricksBuilder.create(
          "payment",
          "paymentBrick_container",
          settings
        );
      } catch (error) {
        toast.error(
          translate(locale, TranslationKeysEnum.ERROR_GENERATING_PAYMENT_PANEL)
        );
      }
    };

    renderPaymentBrick();
  }, [locale, companyId, amount, customization, onReady, onSubmit, onError]);

  return <BrickContainer id="paymentBrick_container" />;
};

const BrickContainer = styled("div", {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  marginTop: "$xxl",
  width: "100%",
  height: "auto",
  minHeight: "400px",
});

export default PaymentBrick;
