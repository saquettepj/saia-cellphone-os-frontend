"use client";

import React, { useEffect } from "react";
import { styled } from "@/styles";

interface IStatusScreenBrickProps {
  paymentId: string;
  locale?: string;
  customization?: {
    hideStatusDetails?: boolean;
    hideTransactionDate?: boolean;
    theme?: "default" | "dark" | "bootstrap" | "flat";
  };
  onReady?: () => void;
  onError?: (error: any) => void;
}

const StatusScreenBrick: React.FC<IStatusScreenBrickProps> = ({
  paymentId,
  locale = "pt",
  customization = {
    hideStatusDetails: true,
    hideTransactionDate: true,
    theme: "default",
  },
  onReady = () => {
    console.log("Status Screen Brick is ready!");
  },
  onError = (error) => {
    console.error("Error in Status Screen Brick:", error);
  },
}) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.mercadopago.com/js/v2";
    script.async = true;
    script.onload = () => {

      const mp = new (window as any).MercadoPago(process.env.NEXT_PUBLIC_MERCADO_PAGO_KEY || '', { locale });
      const bricksBuilder = mp.bricks();

      const renderStatusScreenBrick = async () => {
        const settings = {
          initialization: {
            paymentId,
          },
          customization: {
            visual: {
              hideStatusDetails: customization.hideStatusDetails,
              hideTransactionDate: customization.hideTransactionDate,
              style: {
                theme: customization.theme,
              },
            },
          },
          callbacks: {
            onReady: onReady,
            onError: onError,
          },
        };

        try {
          await bricksBuilder.create(
            "statusScreen",
            "statusScreenBrick_container",
            settings
          );
        } catch (error) {
          console.error("Failed to render Status Screen Brick:", error);
        }
      };

      renderStatusScreenBrick();
    };

    document.body.appendChild(script);

    return () => {
      const scriptTag = document.querySelector('script[src="https://sdk.mercadopago.com/js/v2"]');
      if (scriptTag) scriptTag.remove();
    };
  }, [paymentId, locale, customization, onReady, onError]);

  return <BrickContainer id="statusScreenBrick_container" />;
};

const BrickContainer = styled("div", {
  width: "100%",
  height: "auto",
  minHeight: "400px",
});

export default StatusScreenBrick;
