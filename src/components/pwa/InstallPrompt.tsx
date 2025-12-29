"use client"

import { useState, useEffect } from "react"
import { X, Share, PlusSquare } from "lucide-react"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)

  useEffect(() => {
    // Detectar si es iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent)
    setIsIOS(isIOSDevice)

    // Detectar si ya está instalada como app
    const isInStandaloneMode =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true

    setIsStandalone(isInStandaloneMode)

    // Si ya está instalada, no mostrar nada
    if (isInStandaloneMode) return

    // Verificar si ya se mostró el prompt recientemente
    const lastPrompt = localStorage.getItem("pwa-install-prompt-dismissed")
    if (lastPrompt) {
      const dismissedAt = new Date(lastPrompt)
      const daysSinceDismissed = (Date.now() - dismissedAt.getTime()) / (1000 * 60 * 60 * 24)
      if (daysSinceDismissed < 7) return // No mostrar si se cerró hace menos de 7 días
    }

    // Para Android/Chrome, escuchar el evento beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setShowPrompt(true)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

    // Para iOS, mostrar instrucciones después de un delay
    if (isIOSDevice && !isInStandaloneMode) {
      setTimeout(() => setShowPrompt(true), 3000) // Mostrar después de 3 segundos
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstall = async () => {
    if (deferredPrompt) {
      // Android/Chrome install
      await deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === "accepted") {
        setShowPrompt(false)
      }
      setDeferredPrompt(null)
    }
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem("pwa-install-prompt-dismissed", new Date().toISOString())
  }

  if (!showPrompt || isStandalone) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-[var(--border)] shadow-2xl animate-slide-up">
      <button
        onClick={handleDismiss}
        className="absolute top-2 right-2 p-2 text-[var(--sinvello-text)] hover:text-[var(--sinvello-text-dark)]"
      >
        <X size={20} />
      </button>

      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[#E6336E] to-[#C91E5A] flex items-center justify-center text-white font-bold text-lg shadow-lg">
            SV
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[var(--sinvello-text-dark)]">
              Instalar SinVello Inventario
            </h3>
            <p className="text-sm text-[var(--sinvello-text)]">
              Añade la app a tu pantalla de inicio para un acceso más rápido
            </p>
          </div>
        </div>

        {isIOS ? (
          // Instrucciones para iOS
          <div className="mt-4 p-4 bg-[var(--muted)] rounded-lg">
            <p className="text-sm font-medium text-[var(--sinvello-text-dark)] mb-3">
              Para instalar en iPhone/iPad:
            </p>
            <ol className="text-sm text-[var(--sinvello-text)] space-y-2">
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--sinvello-primary)] text-white text-xs flex items-center justify-center">
                  1
                </span>
                <span className="flex items-center gap-1">
                  Pulsa el botón <Share size={16} className="text-[var(--sinvello-primary)]" /> Compartir
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--sinvello-primary)] text-white text-xs flex items-center justify-center">
                  2
                </span>
                <span className="flex items-center gap-1">
                  Selecciona <PlusSquare size={16} className="text-[var(--sinvello-primary)]" /> &quot;Añadir a pantalla de inicio&quot;
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--sinvello-primary)] text-white text-xs flex items-center justify-center">
                  3
                </span>
                <span>Pulsa &quot;Añadir&quot;</span>
              </li>
            </ol>
          </div>
        ) : (
          // Botón de instalación para Android/Chrome
          <div className="mt-4 flex gap-3">
            <button
              onClick={handleInstall}
              className="flex-1 py-3 px-4 bg-[var(--sinvello-primary)] text-white font-semibold rounded-lg shadow-lg shadow-[var(--sinvello-primary)]/30 hover:bg-[var(--sinvello-primary-hover)] transition-colors"
            >
              Instalar app
            </button>
            <button
              onClick={handleDismiss}
              className="py-3 px-4 border border-[var(--border)] rounded-lg hover:bg-[var(--muted)] transition-colors"
            >
              Ahora no
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
