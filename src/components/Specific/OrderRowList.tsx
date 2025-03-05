import React, { useEffect, useState } from "react";
import { styled } from "@/styles";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import InputField from "@/components/InputField";
import { translate } from "@/i18n/translate";
import { useLocale } from "../Contexts/LocaleContext";
import SelectField from "../SelectField";
import { generateOptionsDataWithLabel } from "@/utils/generateOptionsDataWithLabel";
import { animations } from "@/styles/animations";
import { CreateOrderItemValidatorData } from "@/validators/CreateOrderItemsValidator";
import { ICompany } from "@/interfaces/ICompany";
import { OrderTypeEnum, ProductTypeEnum, RoleEnum } from "@/i18n/enums/DataKeyEnum";
import { findColumnKeyByField, generateTableData } from "@/utils/generateTableData";
import { IProduct } from "@/interfaces/IProduct";
import { IOrderItem } from "@/interfaces/IOrderItem";
import { toast } from "react-toastify";

interface OrderItemListProps {
  productModalContents: {
    product: {
      addModalContent: (closeModal: () => void) => React.ReactNode
      editModalContent: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode
      columnMapping: {[key: string]: string;}
    }
    service: {
      addModalContent: (closeModal: () => void) => React.ReactNode
      editModalContent: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode
      columnMapping: {[key: string]: string;}
    }
  }
  companyData: ICompany | undefined;
  orderType: OrderTypeEnum | undefined;
  orderItemsData: Partial<IOrderItem & {employeeId?: string}>[];
  orderFormErrors: { [key in keyof CreateOrderItemValidatorData]?: string }[];
  handleOrderItemsFormDataChange: (
    index: number,
    field: keyof CreateOrderItemValidatorData
  ) => (value: string | number | undefined) => void;
  addOrderItem: () => void;
  removeOrderItem: (index: number) => void;
}

const OrderItemList: React.FC<OrderItemListProps> = ({
  companyData,
  orderType,
  orderItemsData,
  orderFormErrors,
  productModalContents,
  handleOrderItemsFormDataChange,
  addOrderItem,
  removeOrderItem,
}) => {
  const { locale } = useLocale();
  const [selectedProductIds, setSelectedProductIds] = useState<(string | undefined)[]>([]);

  useEffect(() => {
    const productIds = orderItemsData.map(item => item.productId);
  
    if (productIds.length < 1) {
      setSelectedProductIds([]);
      return;
    }
  
    setSelectedProductIds(productIds);
  }, [orderItemsData]);

  const returnCompanyDataPlusSupplierNameOnProducts = (company: any) => {
    if (company) {
      const { products, suppliers } = company;
    
      if (!products || !suppliers) return company;
    
      return {
        ...company,
        products: products.map((product: any) => {
          const supplier = suppliers.find(
            (supplier: any) => supplier.id === product.supplierId
          );
    
          return {
            ...product,
            supplierName: supplier ? supplier.name : undefined,
          };
        }),
      };
    } else return []
  };
  
  const companyDataWithSupplierNameOnProducts = returnCompanyDataPlusSupplierNameOnProducts(companyData) as ICompany;

  const companyDataOnlyProducts = !!companyData ? companyDataWithSupplierNameOnProducts?.products?.filter(product => (product.type === ProductTypeEnum.PRODUCT)) : []
  const companyDataOnlyServices = !!companyData ? companyDataWithSupplierNameOnProducts?.products?.filter(product => (product.type === ProductTypeEnum.SERVICE)) : []

  const productsTableData = generateTableData(locale, companyDataOnlyProducts, productModalContents.product.columnMapping)
  const serviceTableData = generateTableData(locale, companyDataOnlyServices, productModalContents.service.columnMapping)

  const allProductsTableData = serviceTableData.concat(productsTableData)

  const getProductById = (index: number): IProduct | undefined => {
    return companyData?.products?.find(product => product.id === selectedProductIds[index])
  }

  const productFilteredByOrderType = (orderType === OrderTypeEnum.SALE) ? (companyData?.products || []).filter(product => product.type === ProductTypeEnum.PRODUCT) : (companyData?.products || []).filter(product => product.type === ProductTypeEnum.SERVICE)

  const productOptions = generateOptionsDataWithLabel(
    productFilteredByOrderType || [],
    "description",
    "id"
  );

  const filteredEmployeeOptions = (companyData?.employees || []).filter(employee => employee.role === RoleEnum.TECHNICIAN)

  const employeesOptions = generateOptionsDataWithLabel(
    filteredEmployeeOptions,
    "name",
    "id"
  );

  const handleProductChange = (index: number, value: string) => {
    const searchedProduct = (companyData?.products || []).find(product => product.id === value)
  
    if (searchedProduct?.quantity !== null && searchedProduct?.quantity !== undefined && searchedProduct.type === ProductTypeEnum.PRODUCT) {
      const outOfStock = searchedProduct?.quantity <= 0
      if (outOfStock) {
        toast.warning(translate(locale, TranslationKeysEnum.PRODUCT_ADDED_OUT_OF_STOCK))
      }
    }

    setSelectedProductIds((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });

    handleOrderItemsFormDataChange(index, "employeeId")(undefined);
    handleOrderItemsFormDataChange(index, "productId")(value);
  };

  const handleRemoveOrderItem = (index: number) => {
    setSelectedProductIds((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });

    removeOrderItem(index);
  };

  const verifyProductType = (index: number) => {
    return companyData?.products?.find(product => product.id === selectedProductIds[index])?.type || ProductTypeEnum.PRODUCT
  }

  const formattedProductDataToFetch = (index: number) => {
    const productType = verifyProductType(index)

    const idColumnKey = findColumnKeyByField("id", productType === ProductTypeEnum.PRODUCT ? productModalContents.product.columnMapping : productModalContents.service.columnMapping) || 0;

    const productOnTableFormat = allProductsTableData.find(product => product[idColumnKey] === selectedProductIds[index])
  
    return productOnTableFormat;
  };

  return (
    <ListWrapper>
      <TitleContainer>
        <ListTitle>{translate(locale, TranslationKeysEnum.ITEMS)}</ListTitle>
      </TitleContainer>
      <ContentWrapper>
        {orderItemsData.map((item, index) => (
          <Row key={index}>
            <RowInputs>
              <BigWrapper>
                <SelectField
                  disabled={!!item?.registeredProductPrice}
                  label={orderType === OrderTypeEnum.SALE ? translate(locale, TranslationKeysEnum.PRODUCT) : translate(locale, TranslationKeysEnum.SERVICE)}
                  labelButtonIcon={{modalContent: orderType === OrderTypeEnum.SALE ? productModalContents.product.addModalContent : productModalContents.service.addModalContent, iconPath: '/images/addIcon.png'}}
                  inputButtonIcon={ item?.registeredProductPrice ? undefined :
                    {modalContent: (closeModal) => getProductById(index)?.type === ProductTypeEnum.PRODUCT ? 
                      productModalContents.product.editModalContent(closeModal, formattedProductDataToFetch(index)) :
                      productModalContents.service.editModalContent(closeModal, formattedProductDataToFetch(index))
                    , iconPath: '/images/editIcon.png'}}
                  marginOff
                  options={productOptions}
                  showPartialValue
                  value={item.productId || ""}
                  searchActivated
                  searchPlaceholder={translate(
                    locale,
                    TranslationKeysEnum.SEARCH_PLACEHOLDER
                  )}
                  onChange={(value) => handleProductChange(index, (value || '').toString())}
                  error={orderFormErrors[index]?.productId}
                />
              </BigWrapper>
              {companyData?.hasCost && 
                <SmallWrapper>
                  <InputField
                    label={translate(locale, TranslationKeysEnum.COST)}
                    disabled
                    marginOff
                    allowNumbersOnly
                    currency
                    value={
                      companyData?.products &&
                      companyData.products.find(
                        (product) => product.id === selectedProductIds[index]
                      )?.cost || ""
                    }
                    onChange={() => {}}
                  />
                </SmallWrapper>
              }
              <SmallWrapper>
                <InputField
                  label={translate(locale, TranslationKeysEnum.PRICE)}
                  disabled
                  marginOff
                  allowNumbersOnly
                  currency
                  value={item?.registeredProductPrice ? item.registeredProductPrice :
                    companyData?.products &&
                    companyData.products.find(
                      (product) => product.id === selectedProductIds[index]
                    )?.price || ""
                  }
                  onChange={() => {}}
                />
              </SmallWrapper>
              <SmallWrapper>
                <InputField
                  label={translate(locale, TranslationKeysEnum.DISCOUNT)}
                  marginOff
                  value={item.discount || ""}
                  currency
                  onChange={(value) =>
                    handleOrderItemsFormDataChange(index, "discount")(Number(value))
                  }
                  error={orderFormErrors[index]?.discount}
                />
              </SmallWrapper>
              <SmallWrapper>
                <InputField
                  label={translate(locale, TranslationKeysEnum.QUANTITY)}
                  marginOff
                  allowNumbersOnly
                  value={item.quantity || ""}
                  onChange={(value) =>
                    handleOrderItemsFormDataChange(index, "quantity")(Number(value))
                  }
                  error={orderFormErrors[index]?.quantity}
                />
              </SmallWrapper>
              <SmallWrapper>
                <InputField
                  label={translate(locale, TranslationKeysEnum.TOTAL)}
                  disabled
                  marginOff
                  allowNumbersOnly
                  currency
                  value={Math.max((((item?.registeredProductPrice || (companyData?.products?.find((product) => product.id === selectedProductIds[index])?.price) || 0) - (item?.discount || 0)) * (item?.quantity || 1)),0)}
                  onChange={() => {}}
                />
              </SmallWrapper>
              <SelectField
                label={translate(locale, TranslationKeysEnum.RESPONSIBLE_TECHNICIAN)}
                disabled={!!(companyData?.products?.find((product) => product.id === selectedProductIds[index])?.type  === ProductTypeEnum.PRODUCT)}
                marginOff
                showPartialValue
                options={employeesOptions}
                clearOption
                searchActivated
                value={item.employeeId || ''}
                onChange={value => handleOrderItemsFormDataChange(index, "employeeId")(value)}
                error={orderFormErrors[index]?.employeeId}
              />
            </RowInputs>
            <ButtonWrapper disabled={orderItemsData.length <= 1}
              onMouseDown={
                !(orderItemsData.length <= 1)
                  ? (event) => {
                      event.stopPropagation();
                      handleRemoveOrderItem(index);
                    }
                  : () => {}
              } 
            >
              <ButtonImage src={"/images/trashRedIcon.png"} alt="Remove item" />
            </ButtonWrapper>
          </Row>
        ))}
      </ContentWrapper>
      <AddIcon
        src="/images/addIcon.png"
        alt="Add icon"
        onMouseDown={(event) => {
          event.stopPropagation();
          addOrderItem();
        }}
      />
    </ListWrapper>
  );
};

const ListWrapper = styled("div", {
  marginTop: "$xxl",
  display: "flex",
  flexDirection: "column",
  padding: "$md",
  borderRadius: "$lg",
  backgroundColor: "$subtleBackground",
  alignContent: 'space-between',
  gap: "$md",
  width: "100%",
  boxShadow: '$light',
});

const TitleContainer = styled("div", {
  display: "flex",
  alignItems: "start",
  marginTop: "$sm",
  marginBottom: "$sm",
  marginLeft: "$md",
  marginRight: "$md",
});

const ListTitle = styled("h1", {
  opacity: 0.8,
  alignSelf: "center",
  color: "$textPrimary",
  letterSpacing: "0.8px",
  fontWeight: 600,
  fontSize: "$xxl",
  fontFamily: "$primary",
});

const AddIcon = styled("img", {
  display: 'flex',
  alignSelf: 'center',
  width: "40px",
  height: "40px",
  marginLeft: "$sm",
  cursor: "pointer",
  pointerEvents: "all",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const ContentWrapper = styled("div", {
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  padding: "$sm",
  borderRadius: "$lg",
  backgroundColor: "$background",

  '@media (max-width: 768px)': {
    overflowX: 'scroll',
  },
});

const Row = styled("div", {
  display: "flex",
  width: '100%',
  alignItems: "center",
  gap: "$md",
  padding: "$sm",
  borderRadius: "$sm",

  '@media (max-width: 768px)': {
    width: '1300px',
  },
});

const RowInputs = styled("div", {
  display: 'flex',
  flexDirection: 'row',
  width: '100%',
  gap: '$md',
  flexWrap: 'nowrap',
  alignItems: 'stretch',
});

const SmallWrapper = styled('div', {
  display: 'flex',
  width: '55%',
});

const BigWrapper = styled('div', {
  display: 'flex',
  width: '170%',
});

const ButtonWrapper = styled("div", {
  display: "flex",
  marginTop: "30px",
  alignSelf: 'flex-start',
  borderRadius: "$rounded",
  width: "45px",
  height: "45px",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "4px",
  cursor: "pointer",
  pointerEvents: "all",
  "&:hover img": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover) img": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
  variants: {
    disabled: {
      true: {
        opacity: 0.7,
        cursor: "unset",
        "& img": {
          filter: 'grayscale(100%)'
        },
        "&:hover img": {
          animation: 'none',
        },
        "&:not(:hover) img": {
          animation: 'none',
        },
      }
    }
  }
});

const ButtonImage = styled("img", {
  width: "30px",
  height: "30px",
});

export default OrderItemList;
