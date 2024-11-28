import { AccountTypeEnum, ProductConditionEnum, ProductTypeEnum, RoleEnum, OrderTypeEnum, PaymentMethodEnum, OrderStatusEnum, PaymentStatusEnum, ServiceStatusEnum, BrazilStatesEnum, CountryEnum } from "../enums/DataKeyEnum";
import { TranslationKeysEnum } from "../enums/TranslationKeysEnum";

export const ptBR = {
  // #################### Enums #######################
  [AccountTypeEnum.NORMAL]: "Normal",
  [AccountTypeEnum.ADMIN]: "Administrador",

  [ProductConditionEnum.NEW]: "Novo",
  [ProductConditionEnum.USED]: "Usado",
  [ProductConditionEnum.GOOD]: "Boa",
  [ProductConditionEnum.BAD]: "Ruim",

  [ProductTypeEnum.PRODUCT]: "Produto",
  [ProductTypeEnum.SERVICE]: "Serviço",

  [RoleEnum.TECHNICIAN]: "Técnico",
  [RoleEnum.ATTENDANT]: "Atendente",

  [OrderTypeEnum.SALE]: "Venda",

  [PaymentMethodEnum.CASH]: "Dinheiro",
  [PaymentMethodEnum.DEBIT_CARD]: "Cartão de Débito",
  [PaymentMethodEnum.CREDIT_CARD]: "Cartão de Crédito",
  [PaymentMethodEnum.ESTIMATE]: "Orçamento",
  [PaymentMethodEnum.INSTALLMENTS]: "Parcelamento",

  [OrderStatusEnum.PENDING]: "Pendente",
  [OrderStatusEnum.COMPLETED]: "Concluído",
  [OrderStatusEnum.CANCELED]: "Cancelado",
  [OrderStatusEnum.AWAITING_SUPPLY]: "Aguardando Fornecimento",

  [PaymentStatusEnum.OPEN]: "Aberto",
  [PaymentStatusEnum.ESTIMATED]: "Estimado",
  [PaymentStatusEnum.INVOICED]: "Faturado",
  [PaymentStatusEnum.FULFILLED]: "Concluído",

  [ServiceStatusEnum.AWAITING_ADJUSTMENT]: "Aguardando Ajuste",

  // #################### Success #######################
  [TranslationKeysEnum.SUCCESS_OPERATION_COMPLETED]: "Operação concluída com sucesso!",
  [TranslationKeysEnum.SUCCESS_DATA_UPDATED]: "Dados atualizados com sucesso!",
  [TranslationKeysEnum.SUCCESS_LOGIN]: "Login realizado com sucesso!",
  [TranslationKeysEnum.SUCCESS_ACCOUNT_CREATED]: "Conta criada com sucesso!",
  [TranslationKeysEnum.COMPANY_UPDATE_SUCCESS]: "Empresa atualizada com sucesso!",
  [TranslationKeysEnum.COMPANY_DELETE_SUCCESS]: "Empresa removida com sucesso!",
  [TranslationKeysEnum.ORDER_UPDATE_SUCCESS]: "Pedido atualizado com sucesso!",
  [TranslationKeysEnum.ORDER_ITEM_UPDATE_SUCCESS]: "Item atualizado com sucesso!",
  [TranslationKeysEnum.TOKEN_UPDATE_SUCCESS]: "Chave de acesso atualizada com sucesso!",
  [TranslationKeysEnum.TOKEN_CREATE_SUCCESS]: "Chave de acesso criada com sucesso!",
  [TranslationKeysEnum.CLIENT_CREATE_SUCCESS]: "Cliente criado com sucesso!",
  [TranslationKeysEnum.CLIENT_UPDATE_SUCCESS]: "Cliente atualizado com sucesso!",
  [TranslationKeysEnum.CLIENT_DELETE_SUCCESS]: "Cliente removido com sucesso!",
  [TranslationKeysEnum.CLIENT_AND_ADDRESS_UPDATE_SUCCESS]: "Cliente e endereço atualizados com sucesso!",
  [TranslationKeysEnum.EMPLOYEE_CREATE_SUCCESS]: "Funcionário criado com sucesso!",
  [TranslationKeysEnum.EMPLOYEE_UPDATE_SUCCESS]: "Funcionário atualizado com sucesso!",
  [TranslationKeysEnum.EMPLOYEE_DELETE_SUCCESS]: "Funcionário removido com sucesso!",
  [TranslationKeysEnum.SUPPLIER_CREATE_SUCCESS]: "Fornecedor criado com sucesso!",
  [TranslationKeysEnum.SUPPLIER_UPDATE_SUCCESS]: "Fornecedor atualizado com sucesso!",
  [TranslationKeysEnum.SUPPLIER_DELETE_SUCCESS]: "Fornecedor removido com sucesso!",
  [TranslationKeysEnum.PRODUCT_CREATE_SUCCESS]: "Produto criado com sucesso!",
  [TranslationKeysEnum.PRODUCT_UPDATE_SUCCESS]: "Produto atualizado com sucesso!",
  [TranslationKeysEnum.PRODUCT_DELETE_SUCCESS]: "Produto deletado com sucesso!",
  [TranslationKeysEnum.SERVICE_CREATE_SUCCESS]: "Serviço criado com sucesso",
  [TranslationKeysEnum.SERVICE_UPDATE_SUCCESS]: "Serviço atualizado com sucesso",
  [TranslationKeysEnum.SERVICE_DELETE_SUCCESS]: "Serviço removido com sucesso",

  // #################### Errors #######################
  [TranslationKeysEnum.ERROR_CONNECTION]: "Falha de conexão!",
  [TranslationKeysEnum.ERROR_UNKNOWN]: "Erro desconhecido",
  [TranslationKeysEnum.ERROR_API_CALL]: "Erro na chamada de API:",
  [TranslationKeysEnum.ZIP_CODE_NOT_FOUND]: 'CEP não encontrado!',
  [TranslationKeysEnum.ZIP_CODE_FETCH_ERROR]: 'Erro ao buscar CEP!',

  // #################### Validators #######################
  [TranslationKeysEnum.VALIDATION_VALUE_REQUIRED]: "Campo obrigatório.",
  [TranslationKeysEnum.VALIDATION_CNPJ_LENGTH]: "O CNPJ deve ter exatamente 14 dígitos.",
  [TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC]: "O CNPJ deve conter apenas números.",
  [TranslationKeysEnum.VALIDATION_EMAIL_INVALID]: "Endereço de e-mail inválido.",
  [TranslationKeysEnum.VALIDATION_NAME_REQUIRED]: "O nome é obrigatório.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH]: "A senha deve ter pelo menos 8 caracteres.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY]: "A senha deve ter pelo menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH]: "As senhas não correspondem.",
  [TranslationKeysEnum.VALIDATION_TERMS_REQUIRED]: "Você deve aceitar os Termos e Condições.",
  [TranslationKeysEnum.VALIDATION_UUID_INVALID]: "Formato de UUID inválido.",
  [TranslationKeysEnum.VALIDATION_VALUE_POSITIVE]: "O valor deve ser um número positivo.",
  [TranslationKeysEnum.VALIDATION_NUMBER_REQUIRED]: "O número é obrigatório.",
  [TranslationKeysEnum.VALIDATION_TYPE_REQUIRED]: "O tipo é obrigatório.",
  [TranslationKeysEnum.VALIDATION_STATUS_REQUIRED]: "O status é obrigatório.",
  [TranslationKeysEnum.VALIDATION_PAYDATE_REQUIRED]: "A data de pagamento é obrigatória.",
  [TranslationKeysEnum.VALIDATION_PAYMENT_METHOD_REQUIRED]: "O método de pagamento é obrigatório.",
  [TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM]: "A quantidade deve ser no mínimo 1.",
  [TranslationKeysEnum.VALIDATION_CPF_LENGTH]: "O CPF deve ter exatamente 11 dígitos.",
  [TranslationKeysEnum.VALIDATION_CPF_NUMERIC]: "O CPF deve conter apenas números.",
  [TranslationKeysEnum.VALIDATION_PHONE_REQUIRED]: "O número de telefone é obrigatório.",
  [TranslationKeysEnum.VALIDATION_PHONE_NUMERIC]: "O telefone deve conter apenas números.",
  [TranslationKeysEnum.VALIDATION_COUNTRY_REQUIRED]: "País é obrigatório.",
  [TranslationKeysEnum.VALIDATION_CITY_REQUIRED]: "Cidade é obrigatória.",
  [TranslationKeysEnum.VALIDATION_STATE_REQUIRED]: "Estado é obrigatório.",
  [TranslationKeysEnum.VALIDATION_NEIGHBORHOOD_REQUIRED]: "Bairro é obrigatório.",
  [TranslationKeysEnum.VALIDATION_STREET_REQUIRED]: "Rua é obrigatória.",
  [TranslationKeysEnum.VALIDATION_STREET_NUMBER_REQUIRED]: "Número da rua é obrigatório.",
  [TranslationKeysEnum.VALIDATION_ZIP_CODE_FORMAT]: "O CEP deve seguir o formato 12345678.",
  [TranslationKeysEnum.VALIDATION_CLIENT_ID_INVALID]: "ID do cliente deve ser um UUID válido.",
  [TranslationKeysEnum.VALIDATION_ROLE_INVALID]: "O cargo selecionado é inválido.",
  [TranslationKeysEnum.VALIDATION_CEP_LENGTH]: 'O CEP deve ter exatamente 8 caracteres.',
  [TranslationKeysEnum.VALIDATION_CEP_NUMERIC]: 'O CEP deve conter apenas números.',
  [TranslationKeysEnum.VALIDATION_PRODUCT_TYPE_INVALID]: "Tipo de produto inválido.",
  [TranslationKeysEnum.VALIDATION_PRODUCT_CONDITION_INVALID]: "Condição do produto inválida.",
  [TranslationKeysEnum.VALIDATION_DESCRIPTION_REQUIRED]: "A descrição é obrigatória.",
  [TranslationKeysEnum.VALIDATION_DESCRIPTION_MAX_LENGTH]: "A descrição deve ter no máximo 200 caracteres.",
  [TranslationKeysEnum.VALIDATION_PRICE_MINIMUM]: "O preço deve ser um número positivo.",
  [TranslationKeysEnum.VALIDATION_COST_MINIMUM]: "O custo deve ser um número positivo.",
  [TranslationKeysEnum.VALIDATION_LOCALIZATION_REQUIRED]: "A localização é obrigatória.",
  [TranslationKeysEnum.VALIDATION_SUPPLIER_ID_UUID]: "O ID do fornecedor deve ser um UUID válido.",
  [TranslationKeysEnum.VALIDATION_PHONE_MIN_LENGTH]: "O número de telefone deve ter pelo menos 10 dígitos.",
  
  // #################### Warnings #######################
  [TranslationKeysEnum.NO_OPTIONS_FOUND]: "Nenhuma opção encontrada",


  // #################### ----------- #######################

  // Global - Dictionary
  [TranslationKeysEnum.MONTH_JANUARY]: "Janeiro",
  [TranslationKeysEnum.MONTH_FEBRUARY]: "Fevereiro",
  [TranslationKeysEnum.MONTH_MARCH]: "Março",
  [TranslationKeysEnum.MONTH_APRIL]: "Abril",
  [TranslationKeysEnum.MONTH_MAY]: "Maio",
  [TranslationKeysEnum.MONTH_JUNE]: "Junho",
  [TranslationKeysEnum.MONTH_JULY]: "Julho",
  [TranslationKeysEnum.MONTH_AUGUST]: "Agosto",
  [TranslationKeysEnum.MONTH_SEPTEMBER]: "Setembro",
  [TranslationKeysEnum.MONTH_OCTOBER]: "Outubro",
  [TranslationKeysEnum.MONTH_NOVEMBER]: "Novembro",
  [TranslationKeysEnum.MONTH_DECEMBER]: "Dezembro",

  [TranslationKeysEnum.DAY_SUNDAY]: "Domingo",
  [TranslationKeysEnum.DAY_MONDAY]: "Segunda-feira",
  [TranslationKeysEnum.DAY_TUESDAY]: "Terça-feira",
  [TranslationKeysEnum.DAY_WEDNESDAY]: "Quarta-feira",
  [TranslationKeysEnum.DAY_THURSDAY]: "Quinta-feira",
  [TranslationKeysEnum.DAY_FRIDAY]: "Sexta-feira",
  [TranslationKeysEnum.DAY_SATURDAY]: "Sábado",

  // Global - Labels
  [TranslationKeysEnum.MONTH]: "Mês",
  [TranslationKeysEnum.TRUE_LABEL]: "Sim",
  [TranslationKeysEnum.FALSE_LABEL]: "Não",
  [TranslationKeysEnum.UPDATE_LABEL]: "Atualizar",
  [TranslationKeysEnum.CREATE_LABEL]: "Criar",
  [TranslationKeysEnum.DELETE_LABEL]: "Remover",
  [TranslationKeysEnum.SECRET_KEY_LABEL]: "Chave secreta",
  [TranslationKeysEnum.COMPANY]: "Empresa",
  [TranslationKeysEnum.CLIENT]: "Cliente",
  [TranslationKeysEnum.EMPLOYEE]: "Funcionário",
  [TranslationKeysEnum.ORDER]: "Pedido",
  [TranslationKeysEnum.ORDER_ITEM]: "Item",
  [TranslationKeysEnum.ACCESS_TOKEN]: "Chave de acesso",
  [TranslationKeysEnum.COMPANY_CNPJ]: "CNPJ da empresa",
  [TranslationKeysEnum.TOKENS]: "Chaves",
  [TranslationKeysEnum.STATE]: "Estado",
  [TranslationKeysEnum.COUNTRY]: "País",
  [TranslationKeysEnum.QUANTITY]: "Quantidade",
  [TranslationKeysEnum.REPORTS]: "Relatórios",
  [TranslationKeysEnum.LISTS]: "Listas",
  [TranslationKeysEnum.SUPPLIER]: "Fornecedor",
  [TranslationKeysEnum.PRODUCTS]: "Produtos",
  [TranslationKeysEnum.ORDERS]: "Pedidos",
  [TranslationKeysEnum.CLIENTS]: "Clientes",
  [TranslationKeysEnum.SUPPLIERS]: "Fornecedores",
  [TranslationKeysEnum.EMPLOYEES]: "Funcionários",
  [TranslationKeysEnum.CITY]: "Cidade",
  [TranslationKeysEnum.NEIGHBORHOOD]: "Bairro",
  [TranslationKeysEnum.STREET]: "Rua",
  [TranslationKeysEnum.STREET_NUMBER]: "Número da Rua",
  [TranslationKeysEnum.ZIP_CODE]: "CEP",
  [TranslationKeysEnum.NAME]: 'Nome',
  [TranslationKeysEnum.ID]: 'ID',
  [TranslationKeysEnum.EMAIL]: "E-mail",
  [TranslationKeysEnum.PHONE]: "Telefone",
  [TranslationKeysEnum.TYPE]: "Tipo",
  [TranslationKeysEnum.CONDITION]: "Condição",
  [TranslationKeysEnum.DESCRIPTION]: "Descrição",
  [TranslationKeysEnum.PRICE]: "Preço",
  [TranslationKeysEnum.COST]: "Custo",
  [TranslationKeysEnum.LOCALIZATION]: "Localização",
  [TranslationKeysEnum.SUPPLIER_ID]: "ID do Fornecedor",
  [TranslationKeysEnum.PRODUCTS_AND_SERVICES]: "Produtos e Serviços",
  [TranslationKeysEnum.SERVICES]: "Serviços",
  [TranslationKeysEnum.SUPPLIER_NAME]: "Nome do Fornecedor",

  // Page - 404
  [TranslationKeysEnum.NOT_FOUND_MESSAGE]: "Parece que você se perdeu…",
  [TranslationKeysEnum.BACK_TO_DASHBOARD]: "Voltar para o painel",

  // Page - Login
  [TranslationKeysEnum.LOGIN_TITLE]: "Entrar na Conta",
  [TranslationKeysEnum.LOGIN_DESCRIPTION]: "Por favor, insira seu e-mail e senha para continuar",
  [TranslationKeysEnum.CNPJ]: "CNPJ",
  [TranslationKeysEnum.EMAIL_LABEL]: "Endereço de e-mail",
  [TranslationKeysEnum.PASSWORD_LABEL]: "Senha",
  [TranslationKeysEnum.PASSWORD_CONFIRMATION_LABEL]: "Confirmar senha",
  [TranslationKeysEnum.FORGOT_PASSWORD]: "Esqueceu a senha?",
  [TranslationKeysEnum.REMEMBER_PASSWORD]: "Lembrar senha",
  [TranslationKeysEnum.SIGN_IN_BUTTON]: "Entrar",
  [TranslationKeysEnum.SIGNUP_PROMPT]: "Não tem uma conta?",
  [TranslationKeysEnum.CREATE_ACCOUNT_LINK]: "Criar Conta",

  // Page - Create Account
  [TranslationKeysEnum.CREATE_ACCOUNT_TITLE]: "Criar uma Conta",
  [TranslationKeysEnum.CREATE_ACCOUNT_DESCRIPTION]: "Crie uma conta para continuar",
  [TranslationKeysEnum.COMPANY_NAME_LABEL]: "Nome da empresa",
  [TranslationKeysEnum.TERMS_AND_CONDITIONS]: "Aceito os termos e condições",
  [TranslationKeysEnum.SIGN_UP_BUTTON]: "Cadastrar",
  [TranslationKeysEnum.SIGN_IN_PROMPT]: "Já tem uma conta?",
  [TranslationKeysEnum.ACCOUNT_LINK]: "Entrar",

  // Content - Graphs
  [TranslationKeysEnum.GRAPHICS_DASHBOARD_TITLE]: "Painel de Gráficos",
  [TranslationKeysEnum.COMPANIES_CREATED]: "Empresas Criadas",
  [TranslationKeysEnum.COMPANIES_LOCATION]: "Localização das Empresas",

  // Content - ADMDashboard
  [TranslationKeysEnum.DASHBOARD_TITLE]: "Painel de Controle",
  [TranslationKeysEnum.TOTAL_COMPANY_TITLE]: "Total de Empresas",
  [TranslationKeysEnum.TOTAL_PRODUCT_TITLE]: "Total de Produtos",
  [TranslationKeysEnum.TOTAL_ORDER_TITLE]: "Total de Pedidos",
  [TranslationKeysEnum.TOTAL_NFE_TITLE]: "Total de NFEs",

    // Table - Companies
    [TranslationKeysEnum.TABLE_TITLE_COMPANIES]: "Empresas",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_NAME]: "Nome da Empresa",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_CNPJ]: "CNPJ",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_ID]: "ID da Empresa",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_CREATION_DATE]: "Data de Criação",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_EMAIL]: "Email",
    [TranslationKeysEnum.TABLE_COLUMN_COMPANY_ORDERS]: "Pedidos",
    [TranslationKeysEnum.TABLE_COLUMN_EMAIL_VERIFIED]: "Email Verificado",
    [TranslationKeysEnum.TABLE_COLUMN_PAY_DATE]: "Data de Pagamento",

    // Table - Employees
    [TranslationKeysEnum.TABLE_TITLE_EMPLOYEES]: "Funcionários",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ID]: "ID do Funcionário",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_CPF]: "CPF",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_NAME]: "Nome do Funcionário",
    [TranslationKeysEnum.TABLE_COLUMN_EMPLOYEE_ROLE]: "Cargo",

    // Table - Clients
    [TranslationKeysEnum.TABLE_TITLE_CLIENTS]: "Clientes",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID]: "ID do Cliente",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_CPF]: "CPF",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_NAME]: "Nome do Cliente",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_EMAIL]: "Email",
    [TranslationKeysEnum.TABLE_COLUMN_PHONE]: "Celular",

    // Table - Orders
    [TranslationKeysEnum.TABLE_TITLE_ORDERS]: "Pedidos",
    [TranslationKeysEnum.TABLE_COLUMN_NUMBER]: "Número",
    [TranslationKeysEnum.TABLE_COLUMN_ORDER_ID]: "ID do Pedido",
    [TranslationKeysEnum.TABLE_COLUMN_TYPE]: "Tipo",
    [TranslationKeysEnum.TABLE_COLUMN_ITEMS]: "Items",
    [TranslationKeysEnum.TABLE_COLUMN_STATUS]: "Status",
    [TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD]: "Forma de Pagamento",

    // Table - Items
    [TranslationKeysEnum.TABLE_TITLE_ITEMS]: "Items do pedido",
    [TranslationKeysEnum.TABLE_COLUMN_PRODUCT_ID]: "ID do Produto",
    [TranslationKeysEnum.TABLE_COLUMN_PRODUCT_DESCRIPTION]: "Descrição do Produto",
    [TranslationKeysEnum.TABLE_COLUMN_QUANTITY]: "Quantidade",

  // Content - Tokens
  [TranslationKeysEnum.TOKENS_DASHBOARD_TITLE]: "Painel de Chaves",
  [TranslationKeysEnum.TOTAL_TOKEN_TITLE]: "Total de Chaves",
  [TranslationKeysEnum.TOTAL_ACTIVATED_TOKEN_TITLE]: "Total de Chaves Ativados",
  [TranslationKeysEnum.TOTAL_EXPIRED_TOKEN_TITLE]: "Total de Chaves Expirados",
  [TranslationKeysEnum.TOTAL_AVAILABLE_TOKEN_TITLE]: "Total de Chaves Disponíveis",

    // Table - Tokens
    [TranslationKeysEnum.TOKENS_COLUMN_CODE]: "Código",
    [TranslationKeysEnum.TOKENS_COLUMN_ACTIVATED_AT]: "Ativado Em",
    [TranslationKeysEnum.TOKENS_COLUMN_COMPANY_NAME]: "Nome da Empresa",
    [TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID]: "ID da Empresa",
    [TranslationKeysEnum.TOKENS_COLUMN_STATUS]: "Status",

  // Content - AttendantDashboard
  [TranslationKeysEnum.ATTENDANT_PANEL]: "Painel do Atendente",
  [TranslationKeysEnum.CHANGE_ADDRESS]: "Alterar endereço",

    // Table - Supplier
    [TranslationKeysEnum.TABLE_TITLE_SUPPLIER]: 'Fornecedores',

    // Table - Product
    [TranslationKeysEnum.TABLE_TITLE_PRODUCT]: 'Produtos',
    [TranslationKeysEnum.TABLE_TITLE_SERVICE]: "Serviços",
  
  // Content - TechnicianDashboard
  [TranslationKeysEnum.TECHNICIAN_PANEL]: "Painel do Técnico",

  // Component - Table
  [TranslationKeysEnum.SEARCH_PLACEHOLDER]: "Pesquisar",

  // Component - ADM Sidebar Labels
  [TranslationKeysEnum.SIDEBAR_DASHBOARD]: "Painel",
  [TranslationKeysEnum.SIDEBAR_GRAPHICS]: "Gráficos",
  [TranslationKeysEnum.SIDEBAR_TOKENS]: "Tokens",
  [TranslationKeysEnum.SIDEBAR_SETTINGS]: "Configurações",
  [TranslationKeysEnum.SIDEBAR_LOGOUT]: "Sair",

  // Entity - Token
   // Token - Status
   [TranslationKeysEnum.TOKEN_STATUS_AVAILABLE]: "Disponível",
   [TranslationKeysEnum.TOKEN_STATUS_EXPIRED]: "Expirado",
   [TranslationKeysEnum.TOKEN_STATUS_USED]: "Utilizado",

  // Country
  [CountryEnum.BRA]: 'Brasil',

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
