import { useEffect, useState } from 'react'
import { urlDaLegenda } from '../utils/commons'
import { falaEm, lerVtt } from './legendas'

const INTERVALO = 120

export function useLegenda(refVideo, video, idioma) {
  const [falas, setFalas] = useState([])
  const [fala, setFala] = useState('')
  const [falhou, setFalhou] = useState(false)

  useEffect(() => {
    setFalas([])
    setFala('')
    setFalhou(false)
    if (!idioma) return

    const pedido = new AbortController()
    fetch(urlDaLegenda(video, idioma), { signal: pedido.signal })
      .then((resposta) =>
        resposta.ok ? resposta.text() : Promise.reject(new Error(resposta.status)),
      )
      .then((vtt) => {
        const lidas = lerVtt(vtt)
        if (!lidas.length) throw new Error('Legenda vazia')
        setFalas(lidas)
      })
      .catch((erro) => erro.name !== 'AbortError' && setFalhou(true))
    return () => pedido.abort()
  }, [video, idioma])

  useEffect(() => {
    if (!falas.length) return
    const relogio = setInterval(
      () => setFala(falaEm(falas, refVideo.current?.currentTime ?? 0)),
      INTERVALO,
    )
    return () => clearInterval(relogio)
  }, [falas, refVideo])

  return { fala: idioma ? fala : '', falhou }
}
