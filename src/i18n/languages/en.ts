import { TranslationKeysEnum } from "../enums/TranslationKeysEnum";

export const en = {
  // #################### Validators #######################
  [TranslationKeysEnum.VALIDATION_CNPJ_LENGTH]: "CNPJ must be exactly 14 digits.",
  [TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC]: "CNPJ must contain only numbers.",
  [TranslationKeysEnum.VALIDATION_EMAIL_INVALID]: "Invalid email address.",
  [TranslationKeysEnum.VALIDATION_NAME_REQUIRED]: "Company name is required.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH]: "Password must be at least 8 characters.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY]: "Password must have at least one uppercase letter, one lowercase letter, one number, and one special character.",
  [TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH]: "Passwords do not match.",
  [TranslationKeysEnum.VALIDATION_TERMS_REQUIRED]: "You must accept the Terms and Conditions.",
  // #################### ----------- #######################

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
};
