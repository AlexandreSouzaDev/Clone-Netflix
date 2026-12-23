import { useEffect, useState } from 'react'

let convite = null
const ouvintes = new Set()

addEventListener('beforeinstallprompt', (evento) => {
  evento.preventDefault()
  convite = evento
  ouvintes.forEach((avisar) => avisar(true))
})

addEventListener('appinstalled', () => {
  convite = null
  ouvintes.forEach((avisar) => avisar(false))
})

export function useInstalar() {
  const [podeInstalar, setPodeInstalar] = useState(Boolean(convite))

  useEffect(() => {
    ouvintes.add(setPodeInstalar)
    return () => ouvintes.delete(setPodeInstalar)
  }, [])

  return { podeInstalar, instalar: () => convite?.prompt() }
}
