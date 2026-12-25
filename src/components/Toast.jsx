import { useEffect } from 'react'
import Icon from './Icon.jsx'

export default function Toast({ toast, setToast }) {
  // Start a timer for each new message. If another message arrives first,
  // the cleanup function cancels the old timer.
  useEffect(() => {
    if (!toast) return undefined

    const timer = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast, setToast])

  function handleAction() {
    toast.action.onClick()
    setToast(null)
  }

  // role="status" makes screen readers announce new messages politely.
  return (
    <div className="toast-region" role="status">
      {toast && (
        <div className="toast" key={toast.id}>
          <p>{toast.message}</p>
          {toast.action && (
            <button type="button" className="toast-action" onClick={handleAction}>
              {toast.action.label}
            </button>
          )}
          <button
            type="button"
            className="toast-close"
            aria-label="Dismiss message"
            onClick={() => setToast(null)}
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  )
}
