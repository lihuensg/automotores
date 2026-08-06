import type { InquiryCustomer, InquiryErrors } from '../../types/inquiry'

type Props = { customer: InquiryCustomer; errors: InquiryErrors; onChange: (field: keyof InquiryCustomer, value: string) => void }

export function InquiryCustomerForm({ customer, errors, onChange }: Props) {
  const fields = [
    { key: 'fullName', label: 'Nombre y apellido', required: true, type: 'text', autoComplete: 'name' },
    { key: 'phone', label: 'Teléfono', required: true, type: 'tel', autoComplete: 'tel' },
    { key: 'email', label: 'Correo electrónico (opcional)', required: false, type: 'email', autoComplete: 'email' },
    { key: 'locality', label: 'Localidad (opcional)', required: false, type: 'text', autoComplete: 'address-level2' },
  ] as const
  return <fieldset className="inquiry-fields"><legend>Datos del interesado</legend>{fields.map((field) => <label key={field.key}><span>{field.label}</span><input aria-describedby={errors[field.key] ? `${field.key}-error` : undefined} aria-invalid={Boolean(errors[field.key])} autoComplete={field.autoComplete} onChange={(event) => onChange(field.key, event.target.value)} required={field.required} type={field.type} value={customer[field.key] ?? ''} />{errors[field.key] && <small id={`${field.key}-error`}>{errors[field.key]}</small>}</label>)}</fieldset>
}
