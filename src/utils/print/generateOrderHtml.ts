import { OrderTypeEnum } from "@/i18n/enums/DataKeyEnum";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { ILocale, translate } from "@/i18n/translate";
import { IOrder } from "@/interfaces/IOrder";

export function generateOrderHtml(
  order: IOrder,
  company: any,
  client: any,
  locale: ILocale,
  withTerms: boolean,
): string {
  const currentDate = new Date().toLocaleDateString(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const documentTitle = `${translate(locale, TranslationKeysEnum.ORDER)}_${order.id}_${currentDate}`;

  const totalOrderPrice = order.orderItems.reduce((total, item) => {
    const priceWithDiscount = (item.registeredProductPrice || 0) - (item.discount || 0);
    const itemTotal = (item.quantity || 0) * priceWithDiscount;
    return total + itemTotal;
  }, 0);

  const companyAddress = company.address
    ? `${company.address.street}, ${company.address.streetNumber}, ${company.address.neighborhood}, ${company.address.city} - ${company.address.state}, CEP: ${company.address.zipCode}`
    : translate(locale, TranslationKeysEnum.NOT_AVAILABLE);

  const clientInfo = `
    <p><strong>${translate(locale, TranslationKeysEnum.CLIENT_NAME)}:</strong> ${client.name}</p>
    <p><strong>${translate(locale, TranslationKeysEnum.CLIENT_CPF)}:</strong> ${client.CPF}</p>
    <p><strong>${translate(locale, TranslationKeysEnum.CLIENT_EMAIL)}:</strong> ${client.email}</p>
    <p><strong>${translate(locale, TranslationKeysEnum.CLIENT_PHONE)}:</strong> ${client.phone}</p>
  `;

  const orderTypeLabel =
    order.type === "SALE"
      ? translate(locale, OrderTypeEnum.SALE)
      : translate(locale, OrderTypeEnum.SERVICE);

  const formattedDate = new Date(order.createdAt).toLocaleDateString();

  const termsSection = company.companyTerms && withTerms
    ? `
      <div style="border: 1px solid #000; padding: 10px; margin-top: 8px;">
        <h2 style="font-size: 14px;">${translate(locale, TranslationKeysEnum.RESPONSIBILITY_TERMS)}</h2>
        <p style="font-size: 12px;">${company.companyTerms}</p>
      </div>
    `
    : "";

  const itemsHtml = order.orderItems
    .map((item: any) => {
      const description = item.product?.description || translate(locale, TranslationKeysEnum.NOT_AVAILABLE);
      const quantity = item.quantity || 0;
      const price = item.registeredProductPrice?.toFixed(2) || "0.00";
      const discount = item.discount?.toFixed(2) || "0.00";
      const total = ((item.registeredProductPrice || 0) - (item.discount || 0)) * (item.quantity || 0);

      return `
        <tr>
          <td>${description}</td>
          <td>${quantity}</td>
          <td>R$ ${price}</td>
          <td>R$ ${discount}</td>
          <td>R$ ${total.toFixed(2)}</td>
        </tr>
      `;
    })
    .join("");

  const orderItemsSection = `
    <div style="border: 1px solid #000; padding: 10px; margin-top: 8px;">
      <h2 style="font-size: 14px;">${translate(locale, TranslationKeysEnum.ITEMS)}</h2>
      <table>
        <thead>
          <tr>
            <th>${translate(locale, TranslationKeysEnum.DESCRIPTION)}</th>
            <th>${translate(locale, TranslationKeysEnum.QUANTITY)}</th>
            <th>${translate(locale, TranslationKeysEnum.PRICE)}</th>
            <th>${translate(locale, TranslationKeysEnum.DISCOUNT)}</th>
            <th>${translate(locale, TranslationKeysEnum.TOTAL)}</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>
    </div>
  `;

  return `
    <html>
      <head>
        <title>${documentTitle}</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            padding: 15px;
            font-size: 12px;
          }
          h1 {
            text-align: center;
            font-size: 16px;
          }
          h2 {
            text-align: center;
            font-size: 14px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 8px;
            font-size: 12px;
          }
          th, td {
            border: 1px solid #ccc;
            padding: 5px;
            text-align: left;
          }
          th {
            background-color: #f4f4f4;
          }
          p {
            margin: 3px 0;
            font-size: 12px;
          }
          div {
            border: 1px solid #000;
            padding: 10px;
            margin-top: 8px;
          }
          .info-container {
            display: flex;
            justify-content: space-between;
            gap: 10px;
          }

          .info-box {
            width: 48%;
            border: 1px solid #000;
            padding: 10px;
            box-sizing: border-box;
          }

          @media print {
            div {
              page-break-inside: avoid;
            }
          }
        </style>
      </head>
      <body>
        <h1>${translate(locale, TranslationKeysEnum.ORDER_NUMBER)}: ${order.number}</h1>
        
        <div class="info-container">

          <div class="info-box">
            <h2>${translate(locale, TranslationKeysEnum.COMPANY_INFORMATION)}</h2>
            <p><strong>${translate(locale, TranslationKeysEnum.COMPANY_NAME)}:</strong> ${company.name}</p>
            <p><strong>${translate(locale, TranslationKeysEnum.COMPANY_CNPJ)}:</strong> ${company.CNPJ}</p>
            <p><strong>${translate(locale, TranslationKeysEnum.COMPANY_EMAIL)}:</strong> ${company.email}</p>
            <p><strong>${translate(locale, TranslationKeysEnum.COMPANY_ADDRESS)}:</strong> ${companyAddress}</p>
          </div>

          <div class="info-box">
            <h2>${translate(locale, TranslationKeysEnum.CLIENT_INFORMATION)}</h2>
            ${clientInfo}
          </div>

        </div>
        
        <div>
          <h2>${translate(locale, TranslationKeysEnum.ORDER_DETAILS)}</h2>
          <p><strong>${translate(locale, TranslationKeysEnum.TYPE)}:</strong> ${orderTypeLabel}</p>
          <p><strong>${translate(locale, TranslationKeysEnum.CREATED_AT)}:</strong> ${formattedDate}</p>
          <p><strong>${translate(locale, TranslationKeysEnum.TOTAL)}:</strong> R$ ${totalOrderPrice.toFixed(2)}</p>
          <p><strong>${translate(locale, TranslationKeysEnum.DESCRIPTION)}:</strong> ${order.description || translate(locale, TranslationKeysEnum.NOT_AVAILABLE)}</p>
          ${orderItemsSection}
        </div>
        
        ${termsSection}
      </body>
    </html>
  `;
}
