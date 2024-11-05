import { TranslationKeysEnum } from "../enums/TranslationKeysEnum";

export const ptBR = {
  // #################### Success #######################
  [TranslationKeysEnum.SUCCESS_OPERATION_COMPLETED]: "Operação concluída com sucesso!",
  [TranslationKeysEnum.SUCCESS_ACCOUNT_CREATED]: "Conta criada com sucesso!",
  [TranslationKeysEnum.SUCCESS_DATA_UPDATED]: "Dados atualizados com sucesso!",
  [TranslationKeysEnum.SUCCESS_LOGIN]: "Login realizado com sucesso!",

  // #################### Errors #######################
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
};
