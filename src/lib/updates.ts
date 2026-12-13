import { writable } from 'svelte/store'
import { registerSW } from 'virtual:pwa-register'

// Zeigt einen Hinweis, wenn eine neue App-Version bereitsteht.
// Der Service Worker aktiviert neue Versionen selbst (skipWaiting); spaetestens
// beim naechsten Oeffnen laeuft die neue Version. Der Hinweis bietet an, sofort neu zu laden.
export const needRefresh = writable(false)

export function initUpdates() {
  try {
    registerSW({
      immediate: true,
      onNeedRefresh() {
        needRefresh.set(true)
      },
      onRegisteredSW(_url, reg) {
        if (!reg) return
        // Beim Zurueckkehren in die App und alle 30 Minuten nach Updates schauen.
        const check = () => {
          if (navigator.onLine) reg.update().catch(() => {})
        }
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') check()
        })
        setInterval(check, 30 * 60 * 1000)
      }
    })
    if ('serviceWorker' in navigator) {
      let hadController = !!navigator.serviceWorker.controller
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        // Neue Version hat uebernommen -> Hinweis zum Neuladen zeigen.
        if (hadController) needRefresh.set(true)
        hadController = true
      })
    }
  } catch (e) {
    // Service Worker nicht verfuegbar (z.B. im Dev-Modus) -> ignorieren.
  }
}

export function applyUpdate() {
  needRefresh.set(false)
  location.reload()
}
