import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum"

export interface ICompanyCookie {
  name: string
  email: string
  accountType: string
  termsDate: string
  payType: AccountPayTypeEnum | null
  payDate: string
  accessTokenActivatedAt: string
}