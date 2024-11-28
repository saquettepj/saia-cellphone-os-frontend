import { 
  AccountTypeEnum, 
  ProductConditionEnum, 
  ProductTypeEnum, 
  RoleEnum, 
  OrderTypeEnum, 
  PaymentMethodEnum, 
  OrderStatusEnum, 
  PaymentStatusEnum, 
  ServiceStatusEnum, 
  BrazilStatesEnum,
  CountryEnum
} from "../enums/DataKeyEnum";
import { TranslationKeysEnum } from "../enums/TranslationKeysEnum";

export const en = {
  // #################### Enums #######################
  [AccountTypeEnum.NORMAL]: "Normal",
  [AccountTypeEnum.ADMIN]: "Admin",

  [ProductConditionEnum.NEW]: "New",
  [ProductConditionEnum.USED]: "Used",
  [ProductConditionEnum.GOOD]: "Good",
  [ProductConditionEnum.BAD]: "Bad",

  [ProductTypeEnum.PRODUCT]: "Product",
  [ProductTypeEnum.SERVICE]: "Service",

  [RoleEnum.TECHNICIAN]: "Technician",
  [RoleEnum.ATTENDANT]: "Attendant",

  [OrderTypeEnum.SALE]: "Sale",

  [PaymentMethodEnum.CASH]: "Cash",
  [PaymentMethodEnum.DEBIT_CARD]: "Debit Card",
  [PaymentMethodEnum.CREDIT_CARD]: "Credit Card",
  [PaymentMethodEnum.ESTIMATE]: "Estimate",
  [PaymentMethodEnum.INSTALLMENTS]: "Installments",

  [OrderStatusEnum.PENDING]: "Pending",
  [OrderStatusEnum.COMPLETED]: "Completed",
  [OrderStatusEnum.CANCELED]: "Canceled",
  [OrderStatusEnum.AWAITING_SUPPLY]: "Awaiting Supply",

  [PaymentStatusEnum.OPEN]: "Open",
  [PaymentStatusEnum.ESTIMATED]: "Estimated",
  [PaymentStatusEnum.INVOICED]: "Invoiced",
  [PaymentStatusEnum.FULFILLED]: "Fulfilled",

  [ServiceStatusEnum.AWAITING_ADJUSTMENT]: "Awaiting Adjustment",
  
  // #################### Success #######################
  [TranslationKeysEnum.SUCCESS_OPERATION_COMPLETED]: "Operation completed successfully!",
  [TranslationKeysEnum.SUCCESS_DATA_UPDATED]: "Data updated successfully!",
  [TranslationKeysEnum.SUCCESS_LOGIN]: "Login successful!",
  [TranslationKeysEnum.SUCCESS_ACCOUNT_CREATED]: "Account created successfully!",
  [TranslationKeysEnum.COMPANY_UPDATE_SUCCESS]: "Company updated successfully!",
  [TranslationKeysEnum.COMPANY_DELETE_SUCCESS]: "Company deleted successfully!",
  [TranslationKeysEnum.ORDER_UPDATE_SUCCESS]: "Order updated successfully!",
  [TranslationKeysEnum.ORDER_ITEM_UPDATE_SUCCESS]: "Order item updated successfully!",
  [TranslationKeysEnum.TOKEN_UPDATE_SUCCESS]: "Access token updated successfully!",
  [TranslationKeysEnum.TOKEN_CREATE_SUCCESS]: "Access token created successfully!",
  [TranslationKeysEnum.CLIENT_CREATE_SUCCESS]: "Client created successfully!",
  [TranslationKeysEnum.CLIENT_UPDATE_SUCCESS]: "Client updated successfully!",
  [TranslationKeysEnum.CLIENT_DELETE_SUCCESS]: "Client deleted successfully!",
  [TranslationKeysEnum.CLIENT_AND_ADDRESS_UPDATE_SUCCESS]: "Client and address updated successfully!",
  [TranslationKeysEnum.EMPLOYEE_CREATE_SUCCESS]: "Employee created successfully!",
  [TranslationKeysEnum.EMPLOYEE_UPDATE_SUCCESS]: "Employee updated successfully!",
  [TranslationKeysEnum.EMPLOYEE_DELETE_SUCCESS]: "Employee deleted successfully!",
  [TranslationKeysEnum.SUPPLIER_CREATE_SUCCESS]: "Supplier created successfully!",
  [TranslationKeysEnum.SUPPLIER_UPDATE_SUCCESS]: "Supplier updated successfully!",
  [TranslationKeysEnum.SUPPLIER_DELETE_SUCCESS]: "Supplier deleted successfully!",
  [TranslationKeysEnum.PRODUCT_CREATE_SUCCESS]: "Product created successfully!",
  [TranslationKeysEnum.PRODUCT_UPDATE_SUCCESS]: "Product updated successfully!",
  [TranslationKeysEnum.PRODUCT_DELETE_SUCCESS]: "Product deleted successfully!",
  [TranslationKeysEnum.SERVICE_CREATE_SUCCESS]: "Service successfully created",
  [TranslationKeysEnum.SERVICE_UPDATE_SUCCESS]: "Service updated successfully",
  [TranslationKeysEnum.SERVICE_DELETE_SUCCESS]: "Service deleted successfully",

  // #################### Errors #######################
  [TranslationKeysEnum.ERROR_CONNECTION]: "Connection failure!",
  [TranslationKeysEnum.ERROR_UNKNOWN]: "Unknown error",
  [TranslationKeysEnum.ERROR_API_CALL]: "Error in API call:",
  [TranslationKeysEnum.ZIP_CODE_NOT_FOUND]: 'ZIP Code not found!',
  [TranslationKeysEnum.ZIP_CODE_FETCH_ERROR]: 'Error fetching ZIP Code!',

  // #################### Validators #######################
  [TranslationKeysEnum.VALIDATION_VALUE_REQUIRED]: "This field is mandatory.",
  [TranslationKeysEnum.VALIDATION_CNPJ_LENGTH]: "CNPJ must be exactly 14 digits.",
  [TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC]: "CNPJ must contain only numbers.",
  [TranslationKeysEnum.VALIDATION_EMAIL_INVALID]: "Invalid email address.",
  [TranslationKeysEnum.VALIDATION_NAME_REQUIRED]: "Name is required.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH]: "Password must be at least 8 characters.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY]: "Password must have at least one uppercase letter, one lowercase letter, one number, and one special character.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH]: "Passwords do not match.",
  [TranslationKeysEnum.VALIDATION_TERMS_REQUIRED]: "You must accept the Terms and Conditions.",
  [TranslationKeysEnum.VALIDATION_UUID_INVALID]: "Invalid UUID format.",
  [TranslationKeysEnum.VALIDATION_VALUE_POSITIVE]: "Value must be a positive number.",
  [TranslationKeysEnum.VALIDATION_NUMBER_REQUIRED]: "Number is required.",
  [TranslationKeysEnum.VALIDATION_TYPE_REQUIRED]: "Type is required.",
  [TranslationKeysEnum.VALIDATION_STATUS_REQUIRED]: "Status is required.",
  [TranslationKeysEnum.VALIDATION_PAYDATE_REQUIRED]: "Payment date is required.",
  [TranslationKeysEnum.VALIDATION_PAYMENT_METHOD_REQUIRED]: "Payment method is required.",
  [TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM]: "Quantity must be at least 1.",
  [TranslationKeysEnum.VALIDATION_CPF_LENGTH]: "CPF must be exactly 11 digits.",
  [TranslationKeysEnum.VALIDATION_CPF_NUMERIC]: "CPF must contain only numbers.",
  [TranslationKeysEnum.VALIDATION_PHONE_REQUIRED]: "Phone number is required.",
  [TranslationKeysEnum.VALIDATION_PHONE_NUMERIC]: "The phone number must contain only numbers.",
  [TranslationKeysEnum.VALIDATION_COUNTRY_REQUIRED]: "Country is required.",
  [TranslationKeysEnum.VALIDATION_CITY_REQUIRED]: "City is required.",
  [TranslationKeysEnum.VALIDATION_STATE_REQUIRED]: "State is required.",
  [TranslationKeysEnum.VALIDATION_NEIGHBORHOOD_REQUIRED]: "Neighborhood is required.",
  [TranslationKeysEnum.VALIDATION_STREET_REQUIRED]: "Street is required.",
  [TranslationKeysEnum.VALIDATION_STREET_NUMBER_REQUIRED]: "Street number is required.",
  [TranslationKeysEnum.VALIDATION_ZIP_CODE_FORMAT]: "Zip Code must follow the format 12345678.",
  [TranslationKeysEnum.VALIDATION_CLIENT_ID_INVALID]: "Client ID must be a valid UUID.",
  [TranslationKeysEnum.VALIDATION_ROLE_INVALID]: "The selected role is invalid.",
  [TranslationKeysEnum.VALIDATION_CEP_LENGTH]: 'CEP must have exactly 8 characters.',
  [TranslationKeysEnum.VALIDATION_CEP_NUMERIC]: 'CEP must contain only numbers.',
  [TranslationKeysEnum.VALIDATION_PRODUCT_TYPE_INVALID]: "Invalid product type.",
  [TranslationKeysEnum.VALIDATION_PRODUCT_CONDITION_INVALID]: "Invalid product condition.",
  [TranslationKeysEnum.VALIDATION_DESCRIPTION_REQUIRED]: "Description is required.",
  [TranslationKeysEnum.VALIDATION_DESCRIPTION_MAX_LENGTH]: "Description must be at most 200 characters.",
  [TranslationKeysEnum.VALIDATION_PRICE_MINIMUM]: "Price must be a positive number.",
  [TranslationKeysEnum.VALIDATION_COST_MINIMUM]: "Cost must be a positive number.",
  [TranslationKeysEnum.VALIDATION_LOCALIZATION_REQUIRED]: "Localization is required.",
  [TranslationKeysEnum.VALIDATION_SUPPLIER_ID_UUID]: "Supplier ID must be a valid UUID.",
  [TranslationKeysEnum.VALIDATION_PHONE_MIN_LENGTH]: "The phone number must have at least 10 digits.",

  // #################### Warnings #######################
  [TranslationKeysEnum.NO_OPTIONS_FOUND]: "No options found",

  // #################### ----------- #######################

  // Global - Dictionary
  [TranslationKeysEnum.MONTH_JANUARY]: "January",
  [TranslationKeysEnum.MONTH_FEBRUARY]: "February",
  [TranslationKeysEnum.MONTH_MARCH]: "March",
  [TranslationKeysEnum.MONTH_APRIL]: "April",
  [TranslationKeysEnum.MONTH_MAY]: "May",
  [TranslationKeysEnum.MONTH_JUNE]: "June",
  [TranslationKeysEnum.MONTH_JULY]: "July",
  [TranslationKeysEnum.MONTH_AUGUST]: "August",
  [TranslationKeysEnum.MONTH_SEPTEMBER]: "September",
  [TranslationKeysEnum.MONTH_OCTOBER]: "October",
  [TranslationKeysEnum.MONTH_NOVEMBER]: "November",
  [TranslationKeysEnum.MONTH_DECEMBER]: "December",

  [TranslationKeysEnum.DAY_SUNDAY]: "Sunday",
  [TranslationKeysEnum.DAY_MONDAY]: "Monday",
  [TranslationKeysEnum.DAY_TUESDAY]: "Tuesday",
  [TranslationKeysEnum.DAY_WEDNESDAY]: "Wednesday",
  [TranslationKeysEnum.DAY_THURSDAY]: "Thursday",
  [TranslationKeysEnum.DAY_FRIDAY]: "Friday",
  [TranslationKeysEnum.DAY_SATURDAY]: "Saturday",

  // Global - Labels
  [TranslationKeysEnum.MONTH]: "Month",
  [TranslationKeysEnum.TRUE_LABEL]: "Yes",
  [TranslationKeysEnum.FALSE_LABEL]: "No",
  [TranslationKeysEnum.UPDATE_LABEL]: "Update",
  [TranslationKeysEnum.CREATE_LABEL]: "Create",
  [TranslationKeysEnum.DELETE_LABEL]: "Delete",
  [TranslationKeysEnum.SECRET_KEY_LABEL]: "Secret Key",
  [TranslationKeysEnum.COMPANY]: "Company",
  [TranslationKeysEnum.CLIENT]: "Client",
  [TranslationKeysEnum.EMPLOYEE]: "Employee",
  [TranslationKeysEnum.ORDER]: "Order",
  [TranslationKeysEnum.ORDER_ITEM]: "Order Item",
  [TranslationKeysEnum.ACCESS_TOKEN]: "Access Token",
  [TranslationKeysEnum.COMPANY_CNPJ]: "Company CNPJ",
  [TranslationKeysEnum.TOKENS]: "Tokens",
  [TranslationKeysEnum.STATE]: "State",
  [TranslationKeysEnum.COUNTRY]: "Country",
  [TranslationKeysEnum.QUANTITY]: "Quantity",
  [TranslationKeysEnum.REPORTS]: "Reports",
  [TranslationKeysEnum.LISTS]: "Lists",
  [TranslationKeysEnum.SUPPLIER]: "Supplier",
  [TranslationKeysEnum.PRODUCTS]: "Products",
  [TranslationKeysEnum.ORDERS]: "Orders",
  [TranslationKeysEnum.CLIENTS]: "Clients",
  [TranslationKeysEnum.SUPPLIERS]: "Suppliers",
  [TranslationKeysEnum.EMPLOYEES]: "Employees",
  [TranslationKeysEnum.CITY]: "City",
  [TranslationKeysEnum.NEIGHBORHOOD]: "Neighborhood",
  [TranslationKeysEnum.STREET]: "Street",
  [TranslationKeysEnum.STREET_NUMBER]: "Street Number",
  [TranslationKeysEnum.ZIP_CODE]: "Zip Code",
  [TranslationKeysEnum.NAME]: 'Name',
  [TranslationKeysEnum.ID]: 'ID',
  [TranslationKeysEnum.EMAIL]: "Email",
  [TranslationKeysEnum.PHONE]: "Phone",
  [TranslationKeysEnum.TYPE]: "Type",
  [TranslationKeysEnum.CONDITION]: "Condition",
  [TranslationKeysEnum.DESCRIPTION]: "Description",
  [TranslationKeysEnum.PRICE]: "Price",
  [TranslationKeysEnum.COST]: "Cost",
  [TranslationKeysEnum.LOCALIZATION]: "Localization",
  [TranslationKeysEnum.SUPPLIER_ID]: "Supplier ID",
  [TranslationKeysEnum.PRODUCTS_AND_SERVICES]: "Products & Services",
  [TranslationKeysEnum.SERVICES]: "Services",
  [TranslationKeysEnum.SUPPLIER_NAME]: "Supplier Name",

  // Page - 404
  [TranslationKeysEnum.NOT_FOUND_MESSAGE]: "Looks like you've got lost…",
  [TranslationKeysEnum.BACK_TO_DASHBOARD]: "Back to dashboard",

  // Page - Login
  [TranslationKeysEnum.LOGIN_TITLE]: "Login to Account",
  [TranslationKeysEnum.LOGIN_DESCRIPTION]: "Please enter your email and password to continue",
  [TranslationKeysEnum.CNPJ]: "CNPJ",
  [TranslationKeysEnum.EMAIL_LABEL]: "Email address",
  [TranslationKeysEnum.PASSWORD_LABEL]: "Password",
  [TranslationKeysEnum.PASSWORD_CONFIRMATION_LABEL]: "Password confirmation",
  [TranslationKeysEnum.FORGOT_PASSWORD]: "Forget Password?",
  [TranslationKeysEnum.REMEMBER_PASSWORD]: "Remember Password",
  [TranslationKeysEnum.SIGN_IN_BUTTON]: "Sign In",
  [TranslationKeysEnum.SIGNUP_PROMPT]: "Don't have an account?",
  [TranslationKeysEnum.CREATE_ACCOUNT_LINK]: "Create Account",
  
  // Page - Create Account
  [TranslationKeysEnum.CREATE_ACCOUNT_TITLE]: "Create an Account",
  [TranslationKeysEnum.CREATE_ACCOUNT_DESCRIPTION]: "Create an account to continue",
  [TranslationKeysEnum.COMPANY_NAME_LABEL]: "Company name",
  [TranslationKeysEnum.TERMS_AND_CONDITIONS]: "I accept terms and conditions",
  [TranslationKeysEnum.SIGN_UP_BUTTON]: "Sign Up",
  [TranslationKeysEnum.SIGN_IN_PROMPT]: "Already have an account?",
  [TranslationKeysEnum.ACCOUNT_LINK]: "Login",

  // Content - ADMDashboard
  [TranslationKeysEnum.DASHBOARD_TITLE]: "Dashboard",
  [TranslationKeysEnum.TOTAL_COMPANY_TITLE]: "Total Company",
  [TranslationKeysEnum.TOTAL_PRODUCT_TITLE]: "Total Product",
  [TranslationKeysEnum.TOTAL_ORDER_TITLE]: "Total Orders",
  [TranslationKeysEnum.TOTAL_NFE_TITLE]: "Total NFE",

  // Content - Graphs
  [TranslationKeysEnum.GRAPHICS_DASHBOARD_TITLE]: "Graphics Dashboard",
  [TranslationKeysEnum.COMPANIES_CREATED]: "Companies Created",
  [TranslationKeysEnum.COMPANIES_LOCATION]: "Location of Companies",

    // Table - Companies
    [TranslationKeysEnum.TABLE_TITLE_COMPANIES]: "Companies",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_NAME]: "Company Name",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ]: "CNPJ",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_ID]: "Company ID",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_CREATION_DATE]: "Creation Date",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_EMAIL]: "Email",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_ORDERS]: "Orders",
    [TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED]: "Email Verified",
    [TranslationKeysEnum.TABLE_COLUMN_PAY_DATE]: "Payment Date",

    // Table - Employees
    [TranslationKeysEnum.TABLE_TITLE_EMPLOYEES]: "Employees",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID]: "Employee ID",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF]: "CPF",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME]: "Employee Name",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE]: "Role",

    // Table - Clients
    [TranslationKeysEnum.TABLE_TITLE_CLIENTS]: "Clients",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID]: "Client ID",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF]: "CPF",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME]: "Client Name",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL]: "Email",
    [TranslationKeysEnum.TABLE_COLUMN_PHONE]: "Phone",

    // Table - Orders
    [TranslationKeysEnum.TABLE_TITLE_ORDERS]: "Orders",
    [TranslationKeysEnum.TABLE_COLUMN_NUMBER]: "Number",
    [TranslationKeysEnum.TABLE_COLUMN_ORDER_ID]: "Order ID",
    [TranslationKeysEnum.TABLE_COLUMN_TYPE]: "Type",
    [TranslationKeysEnum.TABLE_COLUMN_ITEMS]: "Items",
    [TranslationKeysEnum.TABLE_COLUMN_STATUS]: "Status",
    [TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD]: "Payment Method",

    // Table - Items
    [TranslationKeysEnum.TABLE_TITLE_ITEMS]: "Order Items",
    [TranslationKeysEnum.TABLE_COLUMN_PRODUCT_ID]: "Product ID",
    [TranslationKeysEnum.TABLE_COLUMN_PRODUCT_DESCRIPTION]: "Product Description",
    [TranslationKeysEnum.TABLE_COLUMN_QUANTITY]: "Quantity",

  // Content - Tokens
  [TranslationKeysEnum.TOKENS_DASHBOARD_TITLE]: "Tokens Dashboard",
  [TranslationKeysEnum.TOTAL_TOKEN_TITLE]: "Total Tokens",
  [TranslationKeysEnum.TOTAL_ACTIVATED_TOKEN_TITLE]: "Total Activated Tokens",
  [TranslationKeysEnum.TOTAL_EXPIRED_TOKEN_TITLE]: "Total Expired Tokens",
  [TranslationKeysEnum.TOTAL_AVAILABLE_TOKEN_TITLE]: "Total Available Tokens",

    // Table - Tokens
    [TranslationKeysEnum.TOKENS_COLUMN_CODE]: "Code",
    [TranslationKeysEnum.TOKENS_COLUMN_ACTIVATED_AT]: "Activated At",
    [TranslationKeysEnum.TOKENS_COLUMN_COMPANY_NAME]: "Company Name",
    [TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID]: "Company ID",
    [TranslationKeysEnum.TOKENS_COLUMN_STATUS]: "Status",

  // Content - AttendantDashboard
  [TranslationKeysEnum.ATTENDANT_PANEL]: "Attendant Panel",
  [TranslationKeysEnum.CHANGE_ADDRESS]: "Change Address",

    // Table - Supplier
    [TranslationKeysEnum.TABLE_TITLE_SUPPLIER]: 'Suppliers',

    // Table - Product
    [TranslationKeysEnum.TABLE_TITLE_PRODUCT]: 'Products',
    [TranslationKeysEnum.TABLE_TITLE_SERVICE]: "Services",
  
  // Content - TechnicianDashboard
  [TranslationKeysEnum.TECHNICIAN_PANEL]: "Technician Panel",

  // Component - Table
  [TranslationKeysEnum.SEARCH_PLACEHOLDER]: "Search",

  // Component - ADM Sidebar Labels
  [TranslationKeysEnum.SIDEBAR_DASHBOARD]: "Dashboard",
  [TranslationKeysEnum.SIDEBAR_GRAPHICS]: "Graphics",
  [TranslationKeysEnum.SIDEBAR_TOKENS]: "Tokens",
  [TranslationKeysEnum.SIDEBAR_SETTINGS]: "Settings",
  [TranslationKeysEnum.SIDEBAR_LOGOUT]: "Logout",

  // Entity - Token
   // Token - Status
   [TranslationKeysEnum.TOKEN_STATUS_AVAILABLE]: "Available",
   [TranslationKeysEnum.TOKEN_STATUS_EXPIRED]: "Expired",
   [TranslationKeysEnum.TOKEN_STATUS_USED]: "Used",

  // Country
  [CountryEnum.BRA]: 'Brazil',

  // Brazil - States
  [BrazilStatesEnum.AC]: 'Acre',
  [BrazilStatesEnum.AL]: 'Alagoas',
  [BrazilStatesEnum.AP]: 'Amapá',
  [BrazilStatesEnum.AM]: 'Amazonas',
  [BrazilStatesEnum.BA]: 'Bahia',
  [BrazilStatesEnum.CE]: 'Ceará',
  [BrazilStatesEnum.DF]: 'Distrito Federal',
  [BrazilStatesEnum.ES]: 'Espírito Santo',
  [BrazilStatesEnum.GO]: 'Goiás',
  [BrazilStatesEnum.MA]: 'Maranhão',
  [BrazilStatesEnum.MT]: 'Mato Grosso',
  [BrazilStatesEnum.MS]: 'Mato Grosso do Sul',
  [BrazilStatesEnum.MG]: 'Minas Gerais',
  [BrazilStatesEnum.PA]: 'Pará',
  [BrazilStatesEnum.PB]: 'Paraíba',
  [BrazilStatesEnum.PR]: 'Paraná',
  [BrazilStatesEnum.PE]: 'Pernambuco',
  [BrazilStatesEnum.PI]: 'Piauí',
  [BrazilStatesEnum.RJ]: 'Rio de Janeiro',
  [BrazilStatesEnum.RN]: 'Rio Grande do Norte',
  [BrazilStatesEnum.RS]: 'Rio Grande do Sul',
  [BrazilStatesEnum.RO]: 'Rondônia',
  [BrazilStatesEnum.RR]: 'Roraima',
  [BrazilStatesEnum.SC]: 'Santa Catarina',
  [BrazilStatesEnum.SP]: 'São Paulo',
  [BrazilStatesEnum.SE]: 'Sergipe',
  [BrazilStatesEnum.TO]: 'Tocantins',
};
