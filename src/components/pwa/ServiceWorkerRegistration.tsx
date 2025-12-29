"use client"

import { useEffect, useState } from "react"

export function ServiceWorkerRegistration() {
  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      // Registrar service worker
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("Service Worker registrado:", reg.scope)
          setRegistration(reg)

          // Verificar actualizaciones
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  // Nueva versión disponible
                  setUpdateAvailable(true)
                }
              })
            }
          })
        })
        .catch((error) => {
          console.error("Error registrando Service Worker:", error)
        })

      // Escuchar mensajes del SW
      navigator.serviceWorker.addEventListener("message", (event) => {
        if (event.data?.type === "UPDATE_AVAILABLE") {
          setUpdateAvailable(true)
        }
      })
    }
  }, [])

  const handleUpdate = () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" })
      setUpdateAvailable(false)
      window.location.reload()
    }
  }

  if (!updateAvailable) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50">
      <div className="bg-white rounded-lg shadow-xl border border-[var(--border)] p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--sinvello-primary)]/10 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-[var(--sinvello-primary)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-[var(--sinvello-text-dark)]">
              Actualización disponible
            </h3>
            <p className="text-sm text-[var(--sinvello-text)] mt-1">
              Hay una nueva versión de la aplicación disponible.
            </p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-[var(--sinvello-primary)] text-white text-sm font-medium rounded-lg hover:bg-[var(--sinvello-primary-hover)] transition-colors"
              >
                Actualizar ahora
              </button>
              <button
                onClick={() => setUpdateAvailable(false)}
                className="px-4 py-2 text-[var(--sinvello-text)] text-sm font-medium hover:bg-[var(--muted)] rounded-lg transition-colors"
              >
                Más tarde
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
