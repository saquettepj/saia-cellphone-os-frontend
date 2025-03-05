import React, { useEffect, useState } from 'react'
import CustomTable from '../CustomTable'
import InfoCards from '../InfoCards'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { getCompanies, IDeleteCompany, ISuperUpdateCompany, superDeleteCompany, superUpdateCompany } from '@/http/routes/company.routes'
import { ICompany } from '@/interfaces/ICompany'
import Loading from '../Loading'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import { SuperUpdateCompanyValidator, SuperUpdateCompanyValidatorData } from '@/validators/SuperUpdateCompanyValidator'
import CheckboxWithLabel from '../CheckboxWithLabel'
import CustomButton from '../CustomButton'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import { UpdateOrderValidator, UpdateOrderValidatorData } from '@/validators/UpdateOrderValidator'
import { IOrder } from '@/interfaces/IOrder'
import { IUpdateOrder, updateOrder } from '@/http/routes/order.routes'
import { UpdateOrderItemValidator, UpdateOrderItemValidatorData } from '@/validators/UpdateOrderItemValidator'
import { IOrderItem } from '@/interfaces/IOrderItem'
import { IUpdateOrderItem, updateOrderItem } from '@/http/routes/orderItem.routes'
import { UpdateEmployeeValidator, UpdateEmployeeValidatorData } from '@/validators/UpdateEmployeeValidator'
import { IEmployee } from '@/interfaces/IEmployee'
import { IUpdateEmployee, updateEmployee } from '@/http/routes/employee.routes'
import { UpdateClientValidator, UpdateClientValidatorData } from '@/validators/UpdateClientValidator'
import { IClient } from '@/interfaces/IClient'
import { IUpdateClient, updateClient } from '@/http/routes/client.routes'
import SelectField from '../SelectField'
import { generateOptionsDataWithLabel } from '@/utils/generateOptionsDataWithLabel'
import { SuperDeleteCompanyValidator, SuperDeleteCompanyValidatorData } from '@/validators/SuperDeleteCompanyValidator'
import SelectFieldEnum from '../SelectFieldEnum'
import { AccountPayTypeEnum, OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum, RoleEnum } from '@/i18n/enums/DataKeyEnum'
import { useLocale } from '../Contexts/LocaleContext'
import GridContentWrapper from '../GridContentWrapper'
import { returnMask } from '@/utils/returnMask'
import { returnExpirationDateByPayType } from '@/utils/returnExpireDateByPayType'

interface CompanyStatistics {
  totalCompanies: number;
  totalProducts: number;
  totalOrders: number;
  totalNfes: number;
}

interface IOrderItemWithDescription extends Partial<IOrderItem> {
  description?: string;
}

interface ADMDashboardProps {}

const ADMDashboard: React.FC<ADMDashboardProps> = () => {
  const { locale } = useLocale();
  const [companiesData, setCompaniesData] = useState<ICompany[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const [updateCompanyFormData, setUpdateCompanyFormData] = useState<SuperUpdateCompanyValidatorData>()
  const [updateCompanyFormErrors, setUpdateCompanyFormErrors] = useState<{ [key in keyof SuperUpdateCompanyValidatorData]?: string }>({})
  const [updateEmployeeFormData, setUpdateEmployeeFormData] = useState<UpdateEmployeeValidatorData>()
  const [updateEmployeeFormErrors, setUpdateEmployeeFormErrors] = useState<{ [key in keyof UpdateEmployeeValidatorData]?: string }>({})
  const [updateClientFormData, setUpdateClientFormData] = useState<UpdateClientValidatorData>()
  const [updateClientFormErrors, setUpdateClientFormErrors] = useState<{ [key in keyof UpdateClientValidatorData]?: string }>({})
  const [updateOrderFormData, setUpdateOrderFormData] = useState<UpdateOrderValidatorData>()
  const [updateOrderFormErrors, setUpdateOrderFormErrors] = useState<{ [key in keyof UpdateOrderValidatorData]?: string }>({})
  const [updateOrderItemFormData, setUpdateOrderItemFormData] = useState<UpdateOrderItemValidatorData>()
  const [updateOrderItemFormErrors, setUpdateOrderItemFormErrors] = useState<{ [key in keyof UpdateOrderItemValidatorData]?: string }>({})

  const [deleteCompanyFormData, setDeleteCompanyFormData] = useState<SuperDeleteCompanyValidatorData>({ password: ''})
  const [deleteCompanyFormErrors, setDeleteCompanyFormErrors] = useState<{ [key in keyof SuperDeleteCompanyValidatorData]?: string }>({})

  const loadCompaniesData = async () => {
    setIsLoaded(false)
    getCompanies().then((response) => setCompaniesData(response.companies)).catch(() => {})
    setIsLoaded(true)
  };

  useEffect(() => {
    loadCompaniesData()
  }, []);

  function calculateCompanyStatistics(companies: ICompany[]): CompanyStatistics {
    return companies.reduce(
      (acc, company) => {
        acc.totalCompanies += 1;
        acc.totalProducts += company.products?.length || 0;
        acc.totalOrders += company.orders?.length || 0;
        acc.totalNfes += company.nfces?.length || 0;
        return acc;
      },
      {
        totalCompanies: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalNfes: 0,
      }
    );
  }

  const companiesStatistics = calculateCompanyStatistics(companiesData)

  const infoCardsData = [
    { title: translate(locale, TranslationKeysEnum.TOTAL_COMPANY_TITLE), value: companiesStatistics.totalCompanies, icon: '/images/infoIconPerson.png' },
    { title: translate(locale, TranslationKeysEnum.TOTAL_PRODUCT_TITLE), value: companiesStatistics.totalProducts, icon: '/images/infoIconBox.png' },
    { title: translate(locale, TranslationKeysEnum.TOTAL_ORDER_TITLE), value: companiesStatistics.totalOrders, icon: '/images/infoIconGraph.png' },
    { title: translate(locale, TranslationKeysEnum.TOTAL_NFE_TITLE), value: companiesStatistics.totalNfes, icon: '/images/infoIconHistory.png' },
  ]

  // ################################ COMPANIES ################################

  const companiesTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_CREATION_DATE),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_EMAIL),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_ORDERS),
    translate(locale, TranslationKeysEnum.NFCES),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED),
    translate(locale, TranslationKeysEnum.SUBSCRIPTION),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAY_DATE),
  ];

  const companiesColumnMapping = {
    row1: 'name',
    row2: 'CNPJ',
    row3: 'id',
    row4: 'createdAt',
    row5: 'email',
    row6: 'orders',
    row7: 'nfces',
    row8: 'emailChecked',
    row9: 'subscription',
    row10: 'payDate',
    storage1: 'payType',
    storage2: 'withNfe'
  }

  const companiesMaskConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ),
      mask: returnMask.CNPJ
    },
  ]

  const handleCompaniesRowClick = (rowData: { [key: string]: any }) => {
    setSelectedCompanyId(rowData.row3 === selectedCompanyId ? null : rowData.row3)
  };

  const companiesColorConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED),
      colors: { green: translate(locale, TranslationKeysEnum.TRUE_LABEL), red: translate(locale, TranslationKeysEnum.FALSE_LABEL) }
    },
    {
      columnName: translate(locale, TranslationKeysEnum.SUBSCRIPTION),
      colors: { green: translate(locale, TranslationKeysEnum.TRUE_LABEL), red: translate(locale, TranslationKeysEnum.FALSE_LABEL) }
    },
  ]

  function addSubscriptionAttribute(companies: any[]) {
    if (!companies) {
      return []
    }

    const referenceDateNow = new Date();
  
    return companies.map((company) => {
      const expirationDate = returnExpirationDateByPayType(company.payDate, company.payType);
  
      return {
        ...company,
        subscription: expirationDate > referenceDateNow,
      };
    });
  }

  const companiesTableData = generateTableData(locale, addSubscriptionAttribute(companiesData), companiesColumnMapping)

  const handleCompanyFormDataChange = (field: keyof SuperUpdateCompanyValidatorData) => (value: string | boolean) => {
    setUpdateCompanyFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateCompanyFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateCompanySubmit = async (originalDataObject: Partial<ICompany>, closeModal: () => void) => {
    try {
      SuperUpdateCompanyValidator.parse(updateCompanyFormData)

      if (originalDataObject?.id && updateCompanyFormData) {
        const entity: ISuperUpdateCompany = {
          name: undefined,
          CNPJ: undefined,
          email: undefined,
          emailChecked: undefined,
          payType: updateCompanyFormData.payType !== originalDataObject.payType ? updateCompanyFormData?.payType : undefined,
          withNfe: updateCompanyFormData.withNfe !== originalDataObject.withNfe ? updateCompanyFormData?.withNfe : undefined,
          payDate: updateCompanyFormData.payDate !== originalDataObject.payDate ? updateCompanyFormData?.payDate : undefined,
        }

        await superUpdateCompany(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.COMPANY_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateCompanyFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<SuperUpdateCompanyValidatorData>(locale, err, setUpdateCompanyFormErrors)
    }
  }

  const returnCompanyEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<ICompany> = revertSingleRow(locale, (data || []), companiesColumnMapping);

    if (!updateCompanyFormData) {
      setUpdateCompanyFormData({
        CNPJ: originalDataObject.CNPJ,
        email: originalDataObject.email,
        name: originalDataObject.name,
        emailChecked: !!originalDataObject.emailChecked,
        payType: originalDataObject?.payType || undefined,
        withNfe: originalDataObject?.withNfe || undefined,
        payDate: originalDataObject?.payDate || undefined,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.COMPANY)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateCompanyFormData(undefined); setUpdateCompanyFormErrors({})}}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_NAME)}
            disabled
            type='text'
            value={updateCompanyFormData?.name || ''}
            onChange={() => {}}
            error={updateCompanyFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ)}
            disabled
            placeholder={returnMask.CNPJ}
            mask={returnMask.CNPJ}
            type='text'
            allowNumbersOnly
            maxLength={14}
            value={updateCompanyFormData?.CNPJ || ''}
            onChange={() => {}}
            error={updateCompanyFormErrors.CNPJ}
          />
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.SUBSCRIPTION)}
            enumObject={AccountPayTypeEnum}
            value={(updateCompanyFormData?.payType || '')}
            onChange={handleCompanyFormDataChange('payType')}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAY_DATE)}
            type='date'
            value={(updateCompanyFormData?.payDate || '')}
            onChange={handleCompanyFormDataChange('payDate')}
            error={updateCompanyFormErrors.payDate}
          />
        </GridContentWrapper>
        <InputField  
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_COMPANY_EMAIL)}
          disabled
          type='email'
          value={updateCompanyFormData?.email || ''}
          onChange={() => {}}
          error={updateCompanyFormErrors.email}
        />
        <CheckboxWithLabel
          label={translate(locale, TranslationKeysEnum.WITH_NFE)}
          align='start'
          checked={!!updateCompanyFormData?.withNfe}
          onChange={handleCompanyFormDataChange('withNfe')}
          marginTop='xxl'
          error={updateCompanyFormErrors.withNfe}
        />
        <CheckboxWithLabel
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED)}
          disabled
          align='start'
          checked={!!updateCompanyFormData?.emailChecked}
          onChange={() => {}}
          marginTop='xxl'
          error={updateCompanyFormErrors.emailChecked}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateCompanySubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const handleCompanyDeleteFormDataChange = (field: keyof SuperDeleteCompanyValidatorData) => (value: string) => {
    setDeleteCompanyFormData((prevData) => ({ ...prevData, [field]: value}));
    setDeleteCompanyFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleDeleteCompanySubmit = async (originalDataObject: Partial<ICompany>, closeModal: () => void) => {
    try {
      SuperDeleteCompanyValidator.parse(deleteCompanyFormData)

      if (!!originalDataObject?.id && !!deleteCompanyFormData?.password) {
        const entity: IDeleteCompany = {
          password: deleteCompanyFormData?.password || ''
        }

        await superDeleteCompany(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.COMPANY_DELETE_SUCCESS))
      }

      loadCompaniesData()
      setDeleteCompanyFormData({ password: ''});
      closeModal();

    } catch (err) {
      handleZodErrors<SuperDeleteCompanyValidatorData>(locale, err, setDeleteCompanyFormErrors)
    }
  }

  const returnCompanyDeleteContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<ICompany> = revertSingleRow(locale, (data || []), companiesColumnMapping);

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.COMPANY)}
        description={originalDataObject.name || ''}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setDeleteCompanyFormData({ password: ''}); setDeleteCompanyFormErrors({})}}
      >
        <InputField  
          label={translate(locale, TranslationKeysEnum.SECRET_KEY_LABEL)}
          placeholder="••••••••"
          type="password"
          value={deleteCompanyFormData?.password || ''}
          onChange={handleCompanyDeleteFormDataChange('password')}
          error={deleteCompanyFormErrors.password}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleDeleteCompanySubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  const selectedCompany = companiesData.find(company => company.id === selectedCompanyId);

  // ################################ EMPLOYEES ################################

  const employeesTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
  ];

  const employeesColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CPF',
    row4: 'role',
    row5: 'phone'
  }

  const employeesMaskConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF),
      mask: returnMask.CPF
    },
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
      mask: returnMask.phone
    },
  ]

  const employeesData = selectedCompany ? selectedCompany.employees : [];

  const employeesTableData = generateTableData(locale, employeesData, employeesColumnMapping)

  const handleEmployeeFormDataChange = (field: keyof UpdateEmployeeValidatorData) => (value: string) => {
    setUpdateEmployeeFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateEmployeeFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateEmployeeSubmit = async (originalDataObject: Partial<IEmployee>, closeModal: () => void) => {
    try {
      UpdateEmployeeValidator.parse(updateEmployeeFormData)

      if (originalDataObject?.id && updateEmployeeFormData) {
        const entity: IUpdateEmployee = {
          name: updateEmployeeFormData.name !== originalDataObject.name ? updateEmployeeFormData.name : undefined,
          CPF: updateEmployeeFormData.CPF !== originalDataObject.CPF ? updateEmployeeFormData.CPF : undefined,
          phone: updateEmployeeFormData.phone !== originalDataObject.phone ? updateEmployeeFormData.phone : undefined,
          role: updateEmployeeFormData.role !== originalDataObject.role ? updateEmployeeFormData.role : undefined,
        }

        await updateEmployee(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.EMPLOYEE_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateEmployeeFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateEmployeeValidatorData>(locale, err, setUpdateEmployeeFormErrors)
    }
  }

  const returnEmployeeEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IEmployee> = revertSingleRow(locale, (data || []), employeesColumnMapping);

    if (!updateEmployeeFormData) {
      setUpdateEmployeeFormData({
        name: originalDataObject.name,
        CPF: originalDataObject.CPF,
        role: originalDataObject.role,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.EMPLOYEE)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateEmployeeFormData(undefined); setUpdateEmployeeFormErrors({})}}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
            disabled
            type='text'
            value={updateEmployeeFormData?.name || ''}
            onChange={() => {}}
            error={updateEmployeeFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF)}
            disabled
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={updateEmployeeFormData?.CPF || ''}
            onChange={() => {}}
            error={updateEmployeeFormErrors.CPF}
          />
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE)}
            disabled
            enumObject={RoleEnum}
            value={updateEmployeeFormData?.role || ''}
            onChange={() => {}}
            error={updateEmployeeFormErrors.role}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            disabled
            disableCopyPaste
            mask='(xx) xxxxx-xxxx'
            value={originalDataObject?.phone || ''}
            onChange={() => {}}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          disabled
          size="max"
          variant="primary"
          onClick={() => {}}
        />
      </FormContainer>
    );
  };

  // ################################ CLIENTS ################################

  const clientsTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
  ];

  const clientsColumnMapping = {
    row1: 'name',
    row2: 'id',
    row3: 'CPF',
    row4: 'email',
    row5: 'phone',
  }

  const clientsMaskConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF),
      mask: returnMask.CPF
    },
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE),
      mask: returnMask.phone
    },
  ]

  const clientsData = selectedCompany ? selectedCompany.clients : [];

  const clientsTableData = generateTableData(locale, clientsData, clientsColumnMapping)

  const handleClientFormDataChange = (field: keyof UpdateClientValidatorData) => (value: string) => {
    setUpdateClientFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateClientFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateClientSubmit = async (originalDataObject: Partial<IClient>, closeModal: () => void) => {
    try {
      UpdateClientValidator.parse(updateClientFormData)

      if (originalDataObject?.id && updateClientFormData) {
        const entity: IUpdateClient = {
          name: updateClientFormData.name !== originalDataObject.name ? updateClientFormData.name : undefined,
          CPF: updateClientFormData.CPF !== originalDataObject.CPF ? updateClientFormData.CPF : undefined,
          email: updateClientFormData.email !== originalDataObject.email ? updateClientFormData.email : undefined,
          phone: updateClientFormData.phone !== originalDataObject.phone ? updateClientFormData.phone : undefined,
        }

        await updateClient(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.CLIENT_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateClientFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateClientValidatorData>(locale, err, setUpdateClientFormErrors)
    }
  }

  const returnClientEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IClient> = revertSingleRow(locale, (data || []), clientsColumnMapping);

    if (!updateClientFormData) {
      setUpdateClientFormData({
        name: originalDataObject.name,
        CPF: originalDataObject.CPF,
        email: originalDataObject.email,
        phone: originalDataObject.phone
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.CLIENT)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateClientFormData(undefined); setUpdateClientFormErrors({})}}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            disabled
            type='text'
            value={updateClientFormData?.name || ''}
            onChange={() => {}}
            error={updateClientFormErrors.name}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF)}
            disabled
            placeholder={returnMask.CPF}
            mask={returnMask.CPF}
            type='text'
            allowNumbersOnly
            maxLength={11}
            value={updateClientFormData?.CPF || ''}
            onChange={() => {}}
            error={updateClientFormErrors.CPF}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL)}
            disabled
            type='text'
            value={updateClientFormData?.email || ''}
            onChange={() => {}}
            error={updateClientFormErrors.email}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PHONE)}
            type='text'
            disabled
            disableCopyPaste
            mask='(xx) xxxxx-xxxx'
            value={originalDataObject?.phone || ''}
            onChange={() => {}}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          disabled
          size="max"
          variant="primary"
          onClick={() => {}}
        />
      </FormContainer>
    );
  };

  // ################################# ORDERS #################################

  const ordersTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_ORDER_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_TYPE),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_ITEMS),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
  ]

  const ordersColumnMapping = {
    row1: 'number',
    row2: 'id',
    row3: 'type',
    row4: 'employeeId',
    row5: 'clientId',
    row6: 'orderItems',
    row7: 'status',
    row8: 'paymentMethod'
  }

  const handleOrdersRowClick = (rowData: { [key: string]: any }) => {
    setSelectedOrderId(rowData.row2 === selectedOrderId ? null : rowData.row2);
  };

  const ordersColorConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS),
      colors: { green: 'Yes', red: 'No' }
    },
    {
      columnName: translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD),
      colors: { green: 'Credit Card', yellow: 'PayPal' }
    }
  ]

  const ordersData = selectedCompany ? selectedCompany.orders : [];

  const ordersTableData = generateTableData(locale, ordersData, ordersColumnMapping)

  const handleOrderFormDataChange = (field: keyof UpdateOrderValidatorData) => (value: string | boolean | number | symbol | undefined) => {
    setUpdateOrderFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateOrderFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateOrderSubmit = async (originalDataObject: Partial<IOrder>, closeModal: () => void) => {
    try {
      UpdateOrderValidator.parse(updateOrderFormData)

      if (originalDataObject?.id && selectedCompanyId && updateOrderFormData) {
        const entity: IUpdateOrder = {
          type: updateOrderFormData.type !== originalDataObject.type ? updateOrderFormData.type : undefined,
          employeeId: updateOrderFormData.employeeId !== originalDataObject.employeeId ? updateOrderFormData.employeeId : undefined,
          clientId: updateOrderFormData.clientId !== originalDataObject.clientId ? updateOrderFormData.clientId : undefined,
          status: updateOrderFormData.status !== originalDataObject.status ? updateOrderFormData.status : undefined,
        }

        await updateOrder(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.ORDER_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateOrderFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateOrderValidatorData>(locale, err, setUpdateOrderFormErrors)
    }
  }

  const returnOrderEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IOrder> = revertSingleRow(locale, (data || []), ordersColumnMapping);

    if (!updateOrderFormData) {
      setUpdateOrderFormData({
        type: originalDataObject.type,
        employeeId: originalDataObject.employeeId,
        clientId: originalDataObject.clientId,
        status: originalDataObject.status,
        paymentMethod: originalDataObject.paymentMethod,
      });
    }

    const employeeOptions = generateOptionsDataWithLabel(employeesData || [], 'name', 'id')
    const clientOptions = generateOptionsDataWithLabel(clientsData || [], 'name', 'id')

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.ORDER)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateOrderFormData(undefined); setUpdateOrderFormErrors({})}}
      >
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER)}
            disabled
            disableCopyPaste
            type='text'
            value={originalDataObject?.number || ''}
            onChange={() => {}}
          />
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_TYPE)}
            disabled
            enumObject={OrderTypeEnum}
            value={updateOrderFormData?.type || ''}
            onChange={() => {}}
          />
          <SelectField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
            disabled
            showPartialValue
            options={employeeOptions}
            searchActivated
            value={updateOrderFormData?.employeeId || ''}
            onChange={() => {}}
            error={updateOrderFormErrors.employeeId}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID)}
            type='text'
            disabled
            disableCopyPaste
            value={updateOrderFormData?.employeeId || ''}
            onChange={() => {}}
          />
          <SelectField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
            disabled
            showPartialValue
            options={clientOptions}
            value={updateOrderFormData?.clientId || ''}
            onChange={() => {}}
            error={updateOrderFormErrors.clientId}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID)}
            disabled
            disableCopyPaste
            type='text'
            value={updateOrderFormData?.clientId || ''}
            onChange={() => {}}
            error={updateOrderFormErrors.clientId}
          />
          <SelectFieldEnum
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_STATUS)}
            disabled
            enumObject={OrderStatusEnum}
            value={updateOrderFormData?.status || ''}
            onChange={() => {}}
            error={updateOrderFormErrors.status}
          />
          <SelectFieldEnum
            disabled
            label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD)}
            enumObject={PaymentMethodEnum}
            value={(updateOrderFormData?.paymentMethod || '')}
            onChange={() => {}}
          />
        </GridContentWrapper>
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          disabled
          size="max"
          variant="primary"
          onClick={() => {}}
        />
      </FormContainer>
    );
  };

  // ################################# ITEMS #################################

  const itemsTableColumns = [
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_ORDER_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PRODUCT_ID),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_PRODUCT_DESCRIPTION),
    translate(locale, TranslationKeysEnum.TABLE_COLUMN_QUANTITY),
  ]

  const itemsColumnMapping = {
    row1: 'id',
    row2: 'productId',
    row3: 'description',
    row4: 'quantity',
  }
  const selectedOrder = ordersData?.find(order => order.id === selectedOrderId)
  const itemsData = selectedOrder ? selectedOrder.orderItems : [];

  function insertDescriptionOnOrderItemsData(orderItems: IOrderItem[]) {
    return orderItems.map(orderItem => {
      return {
        ...orderItem,
        description: orderItem.product ? orderItem.product.description : 'Description not found',
        price: orderItem.product ? orderItem.product.price : null,
        condition: orderItem.product ? orderItem.product.condition : null,
        type: orderItem.product ? orderItem.product.type : null
      };
    });
  }

  const itemsTableData = generateTableData(locale, insertDescriptionOnOrderItemsData(itemsData), itemsColumnMapping)

  const handleOrderItemFormDataChange = (field: keyof UpdateOrderItemValidatorData) => (value: number) => {
    setUpdateOrderItemFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateOrderItemFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateOrderItemSubmit = async (originalDataObject: Partial<IOrderItem>, closeModal: () => void) => {
    try {
      UpdateOrderItemValidator.parse(updateOrderItemFormData)

      if (originalDataObject?.id && selectedOrderId && updateOrderItemFormData) {
        const entity: IUpdateOrderItem = {
          quantity: updateOrderItemFormData.quantity !== originalDataObject.quantity ? updateOrderItemFormData.quantity : undefined,
        }

        await updateOrderItem(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.ORDER_ITEM_UPDATE_SUCCESS))
      }

      loadCompaniesData()
      setUpdateOrderItemFormData(undefined);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateOrderItemValidatorData>(locale, err, setUpdateOrderItemFormErrors)
    }
  }

  const returnOrderItemEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IOrderItemWithDescription> = revertSingleRow(locale, (data || []), itemsColumnMapping);

    if (!updateOrderItemFormData) {
      setUpdateOrderItemFormData({
        quantity: originalDataObject.quantity
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.ORDER_ITEM)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateOrderItemFormData(undefined); setUpdateOrderItemFormErrors({})}}
      >
        <InputField  
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PRODUCT_DESCRIPTION)}
          type='text'
          disabled
          disableCopyPaste
          value={originalDataObject.description || ''}
          onChange={() => {}}
        />
        <InputField  
          label={translate(locale, TranslationKeysEnum.TABLE_COLUMN_QUANTITY)}
          disabled
          allowNumbersOnly
          value={updateOrderItemFormData?.quantity || 0}
          onChange={() => {}}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          disabled
          size="max"
          variant="primary"
          onClick={() => {}}
        />
      </FormContainer>
    );
  };

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.DASHBOARD_TITLE)}</DashboardTitle>
        <InfoCards cards={infoCardsData} />
        <CustomTable 
          title={translate(locale, TranslationKeysEnum.TABLE_TITLE_COMPANIES)} 
          columns={companiesTableColumns} 
          data={companiesTableData}
          maskConfig={companiesMaskConfig}
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAY_DATE)}
          descendingSort
          colorConfig={companiesColorConfig} 
          onRowClick={handleCompaniesRowClick} 
          collapseItemsQuantity={2} 
          editModalContent={returnCompanyEditContentModal}
          deleteModalContent={returnCompanyDeleteContentModal}
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_ORDERS)} 
          columns={ordersTableColumns} 
          data={ordersTableData}
          hasTranslation
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_NUMBER)}
          colorConfig={ordersColorConfig} 
          onRowClick={handleOrdersRowClick} 
          collapseItemsQuantity={2}
          editModalContent={returnOrderEditContentModal}
          hiddenWithNoData 
        />
        <CustomTable 
          title={translate(locale, TranslationKeysEnum.TABLE_TITLE_ITEMS)} 
          columns={itemsTableColumns}
          data={itemsTableData}
          collapseItemsQuantity={2} 
          editModalContent={returnOrderItemEditContentModal}
          hiddenWithNoData
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_CLIENTS)} 
          columns={clientsTableColumns} 
          data={clientsTableData}
          maskConfig={clientsMaskConfig}
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME)}
          collapseItemsQuantity={2}
          editModalContent={returnClientEditContentModal}
          hiddenWithNoData 
        />
        <CustomTable title={translate(locale, TranslationKeysEnum.TABLE_TITLE_EMPLOYEES)} 
          columns={employeesTableColumns} 
          data={employeesTableData}
          maskConfig={employeesMaskConfig}
          hasTranslation
          sortBy={translate(locale, TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME)}
          collapseItemsQuantity={2}
          editModalContent={returnEmployeeEditContentModal}
          hiddenWithNoData 
        />
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',

  '@media (max-width: 768px)': {
    marginRight: '$xxxl',
  },
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xxl',

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
})

export default ADMDashboard
