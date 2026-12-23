import { useEffect, useRef } from 'react'

const LARGURA = 32
const ALTURA = 18
const INTERVALO = 150

// Copia o quadro atual em 32x18 e deixa o CSS desfocar. É a luz do filme na parede.
export function LuzAmbiente({ refVideo, ligada }) {
  const tela = useRef(null)

  useEffect(() => {
    if (!ligada) return
    const contexto = tela.current.getContext('2d')
    const pintar = () => {
      const video = refVideo.current
      if (!video || video.readyState < 2 || document.hidden) return
      contexto.drawImage(video, 0, 0, LARGURA, ALTURA)
    }
    pintar()
    const relogio = setInterval(pintar, INTERVALO)
    return () => clearInterval(relogio)
  }, [ligada, refVideo])

  if (!ligada) return null
  return (
    <canvas
      ref={tela}
      className="luz-ambiente"
      width={LARGURA}
      height={ALTURA}
      aria-hidden="true"
    />
  )
}
