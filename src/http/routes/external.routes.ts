import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ILocale, translate } from '@/i18n/translate';
import axios from 'axios';

export interface IExternalAddress {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
}

export async function fetchAddressByCep(cep: string): Promise<IExternalAddress> {
  const locale: ILocale = localStorage.getItem('locale') as ILocale || 'pt'

  try {
    const response = await axios.get<IExternalAddress>(`https://viacep.com.br/ws/${cep}/json/`);
    if (response.data.erro) {
      throw new Error(translate(locale, TranslationKeysEnum.ZIP_CODE_NOT_FOUND));
    }
    return response.data;
  } catch (error) {
    throw new Error(translate(locale, TranslationKeysEnum.ZIP_CODE_FETCH_ERROR));
  }
}
