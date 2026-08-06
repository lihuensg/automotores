import type { InquiryReason } from '../../types/inquiry'

const REASONS: readonly InquiryReason[] = ['Confirmar compatibilidad', 'Consultar disponibilidad', 'Solicitar precio actualizado', 'Consultar envío', 'Otra consulta']

export function InquiryReasonSelector({ selected, error, onToggle }: { selected: readonly InquiryReason[]; error?: string; onToggle: (reason: InquiryReason) => void }) {
  return <fieldset className="inquiry-reasons" aria-describedby={error ? 'reasons-error' : undefined}><legend>Motivo de consulta</legend>{REASONS.map((reason) => <label key={reason}><input checked={selected.includes(reason)} onChange={() => onToggle(reason)} type="checkbox" /><span>{reason}</span></label>)}{error && <small id="reasons-error">{error}</small>}</fieldset>
}
