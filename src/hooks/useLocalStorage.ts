import { useEffect, useState } from 'react'

/**
 * Reads a value from localStorage once, then saves it back whenever it changes.
 * Generic, so it works for any JSON-friendly type: useLocalStorage<string[]>(...)
 */
export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readStorage(key, fallback))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be full or blocked (e.g. private browsing). The app still works in memory.
    }
  }, [key, value])

  return [value, setValue] as const
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
