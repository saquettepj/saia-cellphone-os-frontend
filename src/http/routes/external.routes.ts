import api from '../Interceptors/apiConfig';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ILocale, translate } from '@/i18n/translate';
import { IAddress } from '@/interfaces/IAddress';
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

export interface IExternalUserData {
  CNPJ: string;
  address: Partial<IAddress>;
  name: string;
  phone: string;
  email: string;
}

export interface IExternalClientData {
  name: string;
}

export async function fetchAddressByCep(cep: string): Promise<IExternalAddress> {
  const locale: ILocale = localStorage.getItem('locale') as ILocale || 'pt'

  try {
    const response = await axios.get<IExternalAddress>(`https://viacep.com.br/ws/${cep}/json/`);

    return response.data;
  } catch (error) {
    throw new Error(translate(locale, TranslationKeysEnum.ZIP_CODE_FETCH_ERROR));
  }
}

export async function fetchUserDataByCNPJ(CNPJ: string): Promise<IExternalUserData> {
  const locale: ILocale = localStorage.getItem('locale') as ILocale || 'pt';

  try {
    const response = await axios.get(`https://open.cnpja.com/office/${CNPJ}`);

    return {
      CNPJ,
      name: response.data.alias || '',
      phone: (response.data.phones[0].area + response.data.phones[0].number) || '',
      email: response.data.emails[0].address || '',
      address: {
        state: response.data.address.state || '',
        city: response.data.address.city || '',
        neighborhood: response.data.address.district || '',
        street: response.data.address.street || '',
        streetNumber: response.data.address.number || '',
        zipCode: response.data.address.zip || '',
      },
    };
  } catch (error) {
    throw new Error(translate(locale, TranslationKeysEnum.DOCUMENT_FETCH_ERROR));
  }
}

export async function fetchClientDataByCPF(CPF: string): Promise<IExternalClientData> {
  const response = await api.get(`/external-client-fetch-name/${CPF}`);
  return response.data;
}
