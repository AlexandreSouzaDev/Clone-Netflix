const COMECO = 15
const FIM = 0.95

export const chaveDe = (id, episodio) => (episodio == null ? id : `${id}:${episodio}`)

export function terminou(registro) {
  return Boolean(registro?.d) && registro.t / registro.d >= FIM
}

export function porcentagem(registro) {
  if (!registro?.d) return 0
  return Math.min(100, (registro.t / registro.d) * 100)
}

// Segundo de onde retomar. Quem mal começou ou já terminou volta do zero.
export function pontoDeRetomada(registro) {
  if (!registro || registro.t < COMECO || terminou(registro)) return 0
  return registro.t
}

// Para uma série: último episódio visto, ou o seguinte se aquele acabou.
export function episodioAtual(item, progresso) {
  const vistos = item.episodios
    .map((_, i) => ({ i, registro: progresso[chaveDe(item.id, i)] }))
    .filter(({ registro }) => registro)
    .sort((a, b) => b.registro.quando - a.registro.quando)

  if (!vistos.length) return 0
  const { i, registro } = vistos[0]
  return terminou(registro) ? Math.min(i + 1, item.episodios.length - 1) : i
}

export function continuarAssistindo(itens, progresso) {
  return itens
    .map((item) => {
      if (item.tipo === 'filme') {
        const registro = progresso[item.id]
        return pontoDeRetomada(registro) ? { item, registro } : null
      }
      const episodio = episodioAtual(item, progresso)
      const registro = progresso[chaveDe(item.id, episodio)]
      const anterior = progresso[chaveDe(item.id, episodio - 1)]
      if (pontoDeRetomada(registro)) return { item, episodio, registro }
      if (!registro && terminou(anterior))
        return { item, episodio, registro: { t: 0, d: 1, quando: anterior.quando } }
      return null
    })
    .filter(Boolean)
    .sort((a, b) => b.registro.quando - a.registro.quando)
}
