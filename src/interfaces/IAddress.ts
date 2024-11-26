export interface IAddress {
  id: string;
  country: string;
  city: string;
  state: string;
  neighborhood: string;
  street: string;
  streetNumber: string;
  zipCode: string;
}

export interface IAddressWithOutId {
  country: string;
  city: string;
  state: string;
  neighborhood: string;
  street: string;
  streetNumber: string;
  zipCode: string;
}