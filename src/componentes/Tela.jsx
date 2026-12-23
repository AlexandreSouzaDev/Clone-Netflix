import { useEffect, useRef, useState } from 'react'
import { cena } from '../utils/cena'
import { qualidadesDe } from '../utils/commons'
import { Icone } from './Icone'

const ESPERA = 1400

function podeTocarSozinho() {
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches
  return !semMovimento && !navigator.connection?.saveData
}

const videoDaPrevia = (item) => (item.tipo === 'serie' ? previaDaSerie(item) : item.video)

function previaDaSerie(item) {
  return (item.episodios.find((ep) => ep.cena === item.id) ?? item.episodios[0]).video
}

// A cena parada do filme que, depois de um instante, começa a se mexer.
export function Tela({ item }) {
  const video = useRef(null)
  const [ligada, setLigada] = useState(false)
  const [tocando, setTocando] = useState(false)
  const [mudo, setMudo] = useState(true)

  useEffect(() => {
    if (!podeTocarSozinho()) return
    const espera = setTimeout(() => setLigada(true), ESPERA)
    return () => clearTimeout(espera)
  }, [])

  function alternar() {
    if (!ligada) setLigada(true)
    else if (video.current.paused) video.current.play()
    else video.current.pause()
  }

  const url = qualidadesDe(videoDaPrevia(item)).find((q) => q.id === 'media').url

  return (
    <div className="tela" style={{ '--proporcao': item.proporcao }}>
      <img src={cena(item.id)} alt="" fetchPriority="high" />
      {ligada && (
        <video
          ref={video}
          src={`${url}#t=${item.previa}`}
          className={tocando ? 'esta-visivel' : ''}
          muted={mudo}
          autoPlay
          loop
          playsInline
          tabIndex={-1}
          aria-hidden="true"
          onPlaying={() => setTocando(true)}
          onPause={() => setTocando(false)}
          onError={() => setLigada(false)}
        />
      )}
      <div className="tela-botoes">
        <button
          type="button"
          className="botao-icone"
          onClick={alternar}
          aria-label={tocando ? 'Pausar a prévia' : 'Tocar a prévia'}
        >
          <Icone nome={tocando ? 'pausar' : 'tocar'} tamanho={20} />
        </button>
        {tocando && (
          <button
            type="button"
            className="botao-icone"
            onClick={() => setMudo(!mudo)}
            aria-label={mudo ? 'Ligar o som da prévia' : 'Desligar o som da prévia'}
          >
            <Icone nome={mudo ? 'mudo' : 'som'} tamanho={20} />
          </button>
        )}
      </div>
    </div>
  )
}

// A luz que a tela joga na sala.
export function LuzDaTela({ item }) {
  return (
    <div className="luz-da-tela" aria-hidden="true">
      <img src={cena(item.id)} alt="" />
    </div>
  )
}
