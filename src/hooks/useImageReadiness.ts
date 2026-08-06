import { useEffect, useState, type RefObject } from 'react'

type LoadState = 'loading' | 'ready' | 'error'

export function useImageReadiness(
  imageRefs: RefObject<Array<HTMLImageElement | null>>,
  expectedCount: number,
) {
  const [loadState, setLoadState] = useState<LoadState>('loading')

  useEffect(() => {
    let isActive = true
    const cleanupCallbacks: Array<() => void> = []
    const images = imageRefs.current.filter(
      (image): image is HTMLImageElement => image !== null,
    )

    if (images.length !== expectedCount) return

    const waitForImage = (image: HTMLImageElement) =>
      new Promise<void>((resolve, reject) => {
        const resolveAfterDecode = () => {
          image
            .decode()
            .catch(() => undefined)
            .then(() => resolve())
        }

        if (image.complete) {
          if (image.naturalWidth > 0) resolveAfterDecode()
          else reject(new Error(`No se pudo cargar ${image.currentSrc || image.src}`))
          return
        }

        const cleanup = () => {
          image.removeEventListener('load', handleLoad)
          image.removeEventListener('error', handleError)
        }
        const handleLoad = () => {
          cleanup()
          resolveAfterDecode()
        }
        const handleError = () => {
          cleanup()
          reject(new Error(`No se pudo cargar ${image.currentSrc || image.src}`))
        }

        image.addEventListener('load', handleLoad, { once: true })
        image.addEventListener('error', handleError, { once: true })
        cleanupCallbacks.push(cleanup)
      })

    Promise.all(images.map(waitForImage))
      .then(() => {
        if (isActive) setLoadState('ready')
      })
      .catch(() => {
        if (isActive) setLoadState('error')
      })

    return () => {
      isActive = false
      cleanupCallbacks.forEach((cleanup) => cleanup())
    }
  }, [expectedCount, imageRefs])

  return {
    hasError: loadState === 'error',
    isReady: loadState === 'ready',
  }
}
