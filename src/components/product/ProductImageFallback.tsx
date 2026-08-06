type ProductImageFallbackProps = {
  altText: string
  decorative?: boolean
}

export function ProductImageFallback({
  altText,
  decorative = false,
}: ProductImageFallbackProps) {
  return (
    <div
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : altText}
      className="product-visual__fallback"
      role={decorative ? undefined : 'img'}
    >
      <svg aria-hidden="true" viewBox="0 0 240 240">
        <circle cx="120" cy="120" r="68" />
        <circle cx="120" cy="120" r="37" />
        <circle cx="120" cy="120" r="13" />
        <path d="M52 120a68 68 0 0 1 136 0" />
      </svg>
      <span>IMAGEN TÉCNICA</span>
    </div>
  )
}
