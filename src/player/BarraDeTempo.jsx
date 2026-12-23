import { useState } from 'react'
import { relogio } from '../utils/formato'

export function BarraDeTempo({ tempo, duracao, carregado, aoBuscar }) {
  const [mira, setMira] = useState(null)
  const parte = (valor) => (duracao ? `${(valor / duracao) * 100}%` : '0%')

  function mirar(evento) {
    const caixa = evento.currentTarget.getBoundingClientRect()
    const posicao = Math.min(1, Math.max(0, (evento.clientX - caixa.left) / caixa.width))
    setMira({ posicao, tempo: posicao * duracao })
  }

  return (
    <div className="barra" onPointerMove={mirar} onPointerLeave={() => setMira(null)}>
      {mira && duracao > 0 && (
        <span className="barra-mira" style={{ left: `${mira.posicao * 100}%` }}>
          {relogio(mira.tempo)}
        </span>
      )}
      <input
        type="range"
        min={0}
        max={Math.floor(duracao) || 0}
        step={1}
        value={Math.floor(tempo)}
        aria-label="Posição no filme"
        aria-valuetext={`${relogio(tempo)} de ${relogio(duracao)}`}
        style={{ '--visto': parte(tempo), '--carregado': parte(carregado) }}
        onChange={(e) => aoBuscar(Number(e.target.value))}
      />
    </div>
  )
}
