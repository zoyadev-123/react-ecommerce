import { useEffect, useState } from 'react'

// Works like useState, but the value survives a page refresh.
// `clean` checks whatever was saved before the app uses it.
export function useLocalStorage(key, initialValue, clean) {
  // Passing a function to useState means storage is read once, on the first render.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : clean(JSON.parse(saved))
    } catch {
      return initialValue // Storage is blocked or the saved text is not valid JSON.
    }
  })

  // Runs after a render in which `key` or `value` changed.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked. The app still works until the page is closed.
    }
  }, [key, value])

  return [value, setValue]
}
