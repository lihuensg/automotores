import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { resolveSelectedVehicle } from '../../data/mockVehicles'
import { useProductInquiry } from '../../hooks/useProductInquiry'
import {
  EMPTY_VEHICLE_SELECTION,
  type CatalogProduct,
  type VehicleSelection,
} from '../../types/catalog'
import { VehicleSelector } from '../catalog/VehicleSelector'
import { InquiryCustomerForm } from './InquiryCustomerForm'
import { InquiryProductSummary } from './InquiryProductSummary'
import { InquiryReasonSelector } from './InquiryReasonSelector'
import { InquirySuccessState } from './InquirySuccessState'
import { InquiryVehicleSummary } from './InquiryVehicleSummary'
import './inquiry.css'

type InquiryDrawerProps = {
  isOpen: boolean
  onClose: () => void
  onVehicleChange: (value: VehicleSelection) => void
  product: CatalogProduct
  quantity: number
  vehicleSelection: VehicleSelection
}

export function InquiryDrawer({
  isOpen,
  onClose,
  onVehicleChange,
  product,
  quantity,
  vehicleSelection,
}: InquiryDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const vehicle = resolveSelectedVehicle(vehicleSelection)
  const inquiry = useProductInquiry(product, quantity, vehicle)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog?.querySelector<HTMLElement>('button, input, select, textarea')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialog) return

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ))
      const first = focusable[0]
      const last = focusable.at(-1)
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const focusFirstError = () => {
    window.requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    })
  }

  const runSubmission = (submit: () => boolean) => {
    if (!submit()) focusFirstError()
  }

  return createPortal(
    <div
      className="inquiry-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        aria-describedby="inquiry-description"
        aria-labelledby="inquiry-title"
        aria-modal="true"
        className="inquiry-drawer"
        ref={dialogRef}
        role="dialog"
      >
        <header>
          <div>
            <span>CONSULTA COMERCIAL</span>
            <h2 id="inquiry-title">Consultar este repuesto</h2>
            <p className="sr-only" id="inquiry-description">
              Completá tus datos y el motivo de la consulta.
            </p>
          </div>
          <button aria-label="Cerrar consulta" onClick={onClose} type="button">×</button>
        </header>

        <div className="inquiry-drawer__content">
          <InquiryProductSummary product={product} quantity={quantity} />
          <InquiryVehicleSummary vehicle={vehicle} />
          {!vehicle && (
            <VehicleSelector
              onChange={onVehicleChange}
              onClear={() => onVehicleChange(EMPTY_VEHICLE_SELECTION)}
              selection={vehicleSelection}
            />
          )}

          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              runSubmission(inquiry.sendWhatsApp)
            }}
          >
            <InquiryCustomerForm
              customer={inquiry.customer}
              errors={inquiry.errors}
              onChange={inquiry.updateCustomer}
            />
            <InquiryReasonSelector
              error={inquiry.errors.reasons}
              onToggle={inquiry.toggleReason}
              selected={inquiry.reasons}
            />
            <label className="inquiry-message">
              <span>Mensaje adicional (opcional)</span>
              <textarea
                onChange={(event) => inquiry.setMessage(event.target.value)}
                rows={4}
                value={inquiry.message}
              />
            </label>
            <details className="inquiry-preview">
              <summary>Vista previa del mensaje</summary>
              <pre>{inquiry.generatedMessage}</pre>
            </details>
            {inquiry.isSuccess && <InquirySuccessState />}
            <div className="inquiry-actions">
              <button type="submit">Enviar consulta por WhatsApp</button>
              <button
                onClick={() => runSubmission(inquiry.submitWeb)}
                type="button"
              >
                Enviar consulta desde la web
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body,
  )
}
