import { TranslationKeysEnum } from "../enums/TranslationKeysEnum";

export const ptBR = {
  // #################### Success #######################
  [TranslationKeysEnum.SUCCESS_OPERATION_COMPLETED]: "Operação concluída com sucesso!",
  [TranslationKeysEnum.SUCCESS_ACCOUNT_CREATED]: "Conta criada com sucesso!",
  [TranslationKeysEnum.SUCCESS_DATA_UPDATED]: "Dados atualizados com sucesso!",
  [TranslationKeysEnum.SUCCESS_LOGIN]: "Login realizado com sucesso!",
  [TranslationKeysEnum.COMPANY_UPDATE_SUCCESS]: 'Empresa atualizada com sucesso!',

  // #################### Errors #######################
  [TranslationKeysEnum.ERROR_CONNECTION]: "Falha de conexão!",
  [TranslationKeysEnum.ERROR_UNKNOWN]: "Erro desconhecido",
  [TranslationKeysEnum.ERROR_API_CALL]: "Erro na chamada de API:",

  // #################### Validators #######################
  [TranslationKeysEnum.VALIDATION_CNPJ_LENGTH]: "O CNPJ deve ter exatamente 14 dígitos.",
  [TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC]: "O CNPJ deve conter apenas números.",
  [TranslationKeysEnum.VALIDATION_EMAIL_INVALID]: "Endereço de e-mail inválido.",
  [TranslationKeysEnum.VALIDATION_NAME_REQUIRED]: "O nome da empresa é obrigatório.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH]: "A senha deve ter pelo menos 8 caracteres.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY]: "A senha deve ter pelo menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH]: "As senhas não correspondem.",
  [TranslationKeysEnum.VALIDATION_TERMS_REQUIRED]: "Você deve aceitar os Termos e Condições.",
  // #################### ----------- #######################

  // Global - Labels
  [TranslationKeysEnum.TRUE_LABEL]: "Sim",
  [TranslationKeysEnum.FALSE_LABEL]: "Não",
  [TranslationKeysEnum.UPDATE_LABEL]: "Atualizar",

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

  // Content - ADMDashboard
  [TranslationKeysEnum.DASHBOARD_TITLE]: "Painel de Controle",
  [TranslationKeysEnum.TOTAL_COMPANY_TITLE]: "Total de Empresas",
  [TranslationKeysEnum.TOTAL_PRODUCT_TITLE]: "Total de Produtos",
  [TranslationKeysEnum.TOTAL_ORDER_TITLE]: "Total de Pedidos",
  [TranslationKeysEnum.TOTAL_NFE_TITLE]: "Total de NFEs",

    // Table - Companies
    [TranslationKeysEnum.TABLE_TITLE_COMPANIES]: "Empresas",
    [TranslationKeysEnum.COMPANY_NAME]: "Nome da Empresa",
    [TranslationKeysEnum.COMPANY_CNPJ]: "CNPJ",
    [TranslationKeysEnum.COMPANY_ID]: "ID",
    [TranslationKeysEnum.COMPANY_CREATION_DATE]: "Data de Criação",
    [TranslationKeysEnum.COMPANY_EMAIL]: "Email",
    [TranslationKeysEnum.COMPANY_ORDERS]: "Pedidos",
    [TranslationKeysEnum.EMAIL_VERIFIED]: "Email Verificado",
    [TranslationKeysEnum.PAY_DATE]: "Data de Pagamento",

    // Table - Orders
    [TranslationKeysEnum.TABLE_TITLE_ORDERS]: "Pedidos",
    [TranslationKeysEnum.TABLE_COLUMN_NUMBER]: "Número",
    [TranslationKeysEnum.TABLE_COLUMN_ID]: "ID",
    [TranslationKeysEnum.TABLE_COLUMN_TYPE]: "Tipo",
    [TranslationKeysEnum.TABLE_COLUMN_CLIENT_ID]: "ID do Cliente",
    [TranslationKeysEnum.TABLE_COLUMN_ITEMS]: "Items",
    [TranslationKeysEnum.TABLE_COLUMN_STATUS]: "Status",
    [TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD]: "Forma de Pagamento",

    // Table - Items
    [TranslationKeysEnum.TABLE_TITLE_ITEMS]: "Items do pedido",
    [TranslationKeysEnum.TABLE_COLUMN_PRODUCT_ID]: "ID do Produto",
    [TranslationKeysEnum.TABLE_COLUMN_QUANTITY]: "Quantidade",

  // Content - Tokens
  [TranslationKeysEnum.TOKENS_TITLE]: "Tokens",
  [TranslationKeysEnum.TOTAL_TOKEN_TITLE]: "Total de Tokens",
  [TranslationKeysEnum.TOTAL_ACTIVATED_TOKEN_TITLE]: "Total de Tokens Ativados",
  [TranslationKeysEnum.TOTAL_EXPIRED_TOKEN_TITLE]: "Total de Tokens Expirados",
  [TranslationKeysEnum.TOTAL_AVAILABLE_TOKEN_TITLE]: "Total de Tokens Disponíveis",

    // Table - Tokens
    [TranslationKeysEnum.TOKENS_COLUMN_CODE]: "Código",
    [TranslationKeysEnum.TOKENS_COLUMN_ACTIVATED_AT]: "Ativado Em",
    [TranslationKeysEnum.TOKENS_COLUMN_COMPANY_NAME]: "Nome da Empresa",
    [TranslationKeysEnum.TOKENS_COLUMN_COMPANY_ID]: "ID da Empresa",
    [TranslationKeysEnum.TOKENS_COLUMN_STATUS]: "Status",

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
};
