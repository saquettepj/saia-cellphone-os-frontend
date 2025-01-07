"use client";

import React, { useEffect } from "react";
import { styled } from "@/styles";

interface IStatusScreenBrickProps {
  paymentId: string | number;
  locale?: string;
  customization?: {
    hideStatusDetails?: boolean;
    hideTransactionDate?: boolean;
    theme?: "default" | "dark" | "bootstrap" | "flat";
  };
  onReady?: (value: any) => void;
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
  onReady = () => {},
  onError = (error) => {},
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
        script.onerror = () => reject(new Error("Failed to load Mercado Pago script"));
        document.body.appendChild(script);
      });
    };

    const renderStatusScreenBrick = async () => {
      try {
        await loadMercadoPagoScript();

        const mp = new (window as any).MercadoPago(
          process.env.NEXT_PUBLIC_MERCADO_PAGO_KEY || "",
          { locale }
        );
        const bricksBuilder = mp.bricks();

        const container = document.getElementById("statusScreenBrick_container");

        if (!container) {
          return;
        }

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
            onReady,
            onError,
          },
        };

        await bricksBuilder.create("statusScreen", "statusScreenBrick_container", settings);
      } catch (error) {}
    };

    renderStatusScreenBrick();

    return () => {
      const container = document.getElementById("statusScreenBrick_container");
      if (container) {
        container.innerHTML = "";
      }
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
