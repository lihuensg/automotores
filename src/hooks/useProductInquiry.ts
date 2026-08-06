import { useEffect, useMemo, useState } from 'react'
import { CONTACT_CONFIG } from '../config/contact'
import type { CatalogProduct, SelectedVehicle } from '../types/catalog'
import type {
  InquiryCustomer,
  InquiryErrors,
  InquiryReason,
  ProductInquiry,
} from '../types/inquiry'

const CUSTOMER_KEYS = {
  fullName: 'motive:customer-name',
  locality: 'motive:customer-locality',
  phone: 'motive:customer-phone',
} as const

function initialCustomer(): InquiryCustomer {
  return {
    fullName: window.localStorage.getItem(CUSTOMER_KEYS.fullName) ?? '',
    phone: window.localStorage.getItem(CUSTOMER_KEYS.phone) ?? '',
    email: '',
    locality: window.localStorage.getItem(CUSTOMER_KEYS.locality) ?? '',
  }
}

export function buildInquiryMessage(inquiry: ProductInquiry, product: CatalogProduct) {
  const lines = [
    'Hola, quiero consultar por este repuesto:',
    '',
    `Producto: ${product.name}`,
    `Marca: ${product.brand}`,
    `Código: ${product.partNumber}`,
    `SKU: ${product.sku}`,
    `Cantidad: ${inquiry.quantity}`,
  ]

  if (inquiry.vehicle) {
    lines.push('', 'Vehículo:', `${inquiry.vehicle.brand} ${inquiry.vehicle.model}`, `Año: ${inquiry.vehicle.numericYear}`, `Motor: ${inquiry.vehicle.engine}`)
  }
  if (inquiry.reasons.length) lines.push('', 'Consulta:', ...inquiry.reasons.map((reason) => `- ${reason}`))
  lines.push('', `Nombre: ${inquiry.customer.fullName}`, `Teléfono: ${inquiry.customer.phone}`)
  if (inquiry.customer.email) lines.push(`Correo: ${inquiry.customer.email}`)
  if (inquiry.customer.locality) lines.push(`Localidad: ${inquiry.customer.locality}`)
  if (inquiry.message) lines.push('', 'Comentario:', inquiry.message)
  return lines.join('\n')
}

export function useProductInquiry(product: CatalogProduct, quantity: number, vehicle?: SelectedVehicle) {
  const [customer, setCustomer] = useState<InquiryCustomer>(initialCustomer)
  const [reasons, setReasons] = useState<InquiryReason[]>([])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(CUSTOMER_KEYS.fullName, customer.fullName)
    window.localStorage.setItem(CUSTOMER_KEYS.phone, customer.phone)
    window.localStorage.setItem(CUSTOMER_KEYS.locality, customer.locality ?? '')
  }, [customer.fullName, customer.locality, customer.phone])

  const inquiry = useMemo<ProductInquiry>(() => ({
    productId: product.id,
    quantity,
    ...(vehicle ? { vehicle } : {}),
    customer,
    reasons,
    ...(message.trim() ? { message: message.trim() } : {}),
  }), [customer, message, product.id, quantity, reasons, vehicle])

  const generatedMessage = useMemo(
    () => buildInquiryMessage(inquiry, product),
    [inquiry, product],
  )

  const validate = () => {
    const nextErrors: InquiryErrors = {}
    if (customer.fullName.trim().length < 2) nextErrors.fullName = 'Ingresá tu nombre y apellido.'
    if (!/^[+\d][\d\s()-]{6,}$/.test(customer.phone.trim())) nextErrors.phone = 'Ingresá un teléfono válido.'
    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) nextErrors.email = 'Ingresá un correo válido.'
    if (!reasons.length) nextErrors.reasons = 'Seleccioná al menos un motivo.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const updateCustomer = (field: keyof InquiryCustomer, value: string) => {
    setCustomer((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setIsSuccess(false)
  }

  const toggleReason = (reason: InquiryReason) => {
    setReasons((current) => current.includes(reason)
      ? current.filter((item) => item !== reason)
      : [...current, reason])
    setErrors((current) => ({ ...current, reasons: undefined }))
  }

  const sendWhatsApp = () => {
    if (!validate()) return false
    const url = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(generatedMessage)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    return true
  }

  const submitWeb = () => {
    if (!validate()) return false
    setIsSuccess(true)
    return true
  }

  return {
    customer, errors, generatedMessage, inquiry, isSuccess, message, reasons,
    sendWhatsApp, setMessage, submitWeb, toggleReason, updateCustomer,
  }
}
