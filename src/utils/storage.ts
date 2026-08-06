export function readStorageString(key: string, fallback = ''): string {
  if (typeof window === 'undefined') return fallback

  try {
    return window.localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

export function readStorageJson<T>(
  key: string,
  fallback: T,
  parse: (value: unknown) => T,
): T {
  if (typeof window === 'undefined') return fallback

  try {
    const stored = window.localStorage.getItem(key)
    return stored ? parse(JSON.parse(stored) as unknown) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: string): boolean {
  if (typeof window === 'undefined') return false

  try {
    window.localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

export function writeStorageJson(key: string, value: unknown): boolean {
  try {
    return writeStorage(key, JSON.stringify(value))
  } catch {
    return false
  }
}
