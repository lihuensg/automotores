import type { SelectedVehicle } from './catalog'

export type InquiryReason =
  | 'Confirmar compatibilidad'
  | 'Consultar disponibilidad'
  | 'Solicitar precio actualizado'
  | 'Consultar envío'
  | 'Otra consulta'

export type InquiryCustomer = {
  fullName: string
  phone: string
  email?: string
  locality?: string
}

export type ProductInquiry = {
  productId: string
  quantity: number
  vehicle?: SelectedVehicle
  customer: InquiryCustomer
  reasons: InquiryReason[]
  message?: string
}

export type InquiryErrors = Partial<Record<keyof InquiryCustomer | 'reasons', string>>

export type ContactConfig = {
  whatsappNumber: string
}
