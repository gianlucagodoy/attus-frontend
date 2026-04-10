export type PhoneType = "Celular" | "Comercial" | "Residencial";

export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  phoneType: PhoneType;
}
