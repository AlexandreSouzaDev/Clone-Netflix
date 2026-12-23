import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Icone } from './Icone'

export function Fileira({ titulo, nota, children }) {
  const trilho = useRef(null)
  const id = useId()
  const [pontas, setPontas] = useState({ inicio: true, fim: true })

  const conferir = useCallback(() => {
    const el = trilho.current
    if (!el) return
    setPontas({
      inicio: el.scrollLeft < 8,
      fim: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    })
  }, [])

  useEffect(() => {
    conferir()
    const observador = new ResizeObserver(conferir)
    observador.observe(trilho.current)
    return () => observador.disconnect()
  }, [conferir, children])

  const rolar = (sentido) =>
    trilho.current.scrollBy({
      left: sentido * trilho.current.clientWidth * 0.8,
      behavior: 'smooth',
    })

  return (
    <section className="fileira" aria-labelledby={id}>
      <div className="fileira-cabeca">
        <h2 id={id}>{titulo}</h2>
        {nota && <p>{nota}</p>}
        <div className="fileira-setas">
          <button
            type="button"
            className="botao-icone"
            aria-label={`Voltar em ${titulo}`}
            disabled={pontas.inicio}
            onClick={() => rolar(-1)}
          >
            <Icone nome="esquerda" />
          </button>
          <button
            type="button"
            className="botao-icone"
            aria-label={`Avançar em ${titulo}`}
            disabled={pontas.fim}
            onClick={() => rolar(1)}
          >
            <Icone nome="direita" />
          </button>
        </div>
      </div>
      <ul className="trilho" ref={trilho} onScroll={conferir}>
        {children}
      </ul>
    </section>
  )
}
