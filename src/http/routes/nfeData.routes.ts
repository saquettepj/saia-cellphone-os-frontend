import api from "../Interceptors/apiConfig";

export interface IGetNfeData {
  id: string;
  companyId: string;
  serializedCertificatePFX: string;
  certificatePasswordEncrypt: string;
  idCSC: string;
  CSC: string;
  IE: string;
  IM: string;
  lastNNF: string;
}

export interface ICreateOrUpdateNfeDataResponse {
  id: string;
  companyId: string;
  serializedCertificatePFX: string;
  certificatePasswordEncrypt: string;
  idCSC: string;
  CSC: string;
  IE: string;
  IM: string;
  lastNNF: string;
}

export interface ICreateOrUpdateNfeData {
  file: File; 
  certificatePassword: string;
  idCSC: string;
  CSC: string;
  IE: string;
  IM: string;
  lastNNF: string;
}

export async function getNfeData(): Promise<IGetNfeData> {
  const response = await api.get(`/nfe-data/list`);
  return response.data;
}

export async function createOrUpdateNfeData(
  data: ICreateOrUpdateNfeData | FormData
): Promise<ICreateOrUpdateNfeDataResponse> {
  let formData: FormData;

  if (data instanceof FormData) {
    formData = data;
  } else {
    formData = new FormData();
    
    if (data.file) {
      formData.append("file", data.file);
    }
    
    formData.append("certificatePassword", data.certificatePassword);
    formData.append("idCSC", data.idCSC);
    formData.append("CSC", data.CSC);
    formData.append("IE", data.IE);
    formData.append("IM", data.IM);
    formData.append("lastNNF", data.lastNNF);
  }

  const response = await api.post(`/nfe-data/config`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
}
