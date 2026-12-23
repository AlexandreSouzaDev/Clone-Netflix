import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icone } from '../componentes/Icone'
import { ListaDeEpisodios } from '../componentes/ListaDeEpisodios'
import { usePerfil } from '../contexto/perfis'
import { parecidosCom } from '../dados/fileiras'
import { cena } from '../utils/cena'
import { paginaNoCommons, qualidadesDe, versaoReserva } from '../utils/commons'
import { relogio } from '../utils/formato'
import { chaveDe, pontoDeRetomada } from '../utils/progresso'
import { Ajustes } from './Ajustes'
import { BarraDeTempo } from './BarraDeTempo'
import { FimDoFilme, ProximoEpisodio } from './FimDaSessao'
import { LuzAmbiente } from './LuzAmbiente'
import { useLegenda } from './useLegenda'

const PULO = 10
const SOME_EM = 2800
const SALVAR_A_CADA = 5
const TOQUE_DUPLO = 300

function qualidadeInicial(qualidades, preferida) {
  const guardada = qualidades.findIndex((q) => q.id === preferida)
  if (guardada >= 0) return guardada
  const { saveData, downlink = 10 } = navigator.connection ?? {}
  if (saveData) return qualidades.length - 1
  if (downlink >= 5 && innerWidth >= 900) return 0
  return qualidades.findIndex((q) => q.id === 'media')
}

export function Player({ item, episodio }) {
  const ep = episodio == null ? null : item.episodios[episodio]
  const video = (ep ?? item).video
  const chave = chaveDe(item.id, episodio)

  const { perfil, itens, salvarProgresso, salvarPreferencias } = usePerfil()
  const { preferencias } = perfil
  const navegar = useNavigate()

  const caixa = useRef(null)
  const refVideo = useRef(null)
  const retomarEm = useRef(pontoDeRetomada(perfil.progresso[chave]))
  const ultimoSalvo = useRef(0)
  const some = useRef(0)
  const ultimoToque = useRef({ quando: 0, lado: 0 })

  const qualidades = useMemo(() => qualidadesDe(video), [video])
  const [indice, setIndice] = useState(() => qualidadeInicial(qualidades, preferencias.qualidade))
  const [reserva, setReserva] = useState(false)
  const [tocando, setTocando] = useState(false)
  const [esperando, setEsperando] = useState(true)
  const [erro, setErro] = useState(false)
  const [acabou, setAcabou] = useState(false)
  const [tempo, setTempo] = useState(retomarEm.current)
  const [duracao, setDuracao] = useState((ep ?? item).duracao)
  const [carregado, setCarregado] = useState(0)
  const [velocidade, setVelocidade] = useState(1)
  const [cheia, setCheia] = useState(false)
  const [painel, setPainel] = useState(null)
  const [visivel, setVisivel] = useState(true)
  const [aviso, setAviso] = useState(null)

  const legendas = item.legendas ?? []
  const [idioma, setIdioma] = useState(() =>
    preferencias.legenda ? (legendas.find((l) => l.startsWith('pt')) ?? null) : null,
  )
  const { fala, falhou } = useLegenda(refVideo, video, idioma)

  const url = reserva ? versaoReserva(video) : qualidades[indice].url
  const temProximo = ep && episodio < item.episodios.length - 1

  // Controles aparecem com qualquer movimento e somem quando o filme está rolando.
  const mostrar = useCallback(() => {
    setVisivel(true)
    clearTimeout(some.current)
    some.current = setTimeout(() => setVisivel(false), SOME_EM)
  }, [])

  useEffect(() => {
    mostrar()
    return () => clearTimeout(some.current)
  }, [mostrar])

  const avisar = useCallback((texto) => setAviso({ texto, id: Date.now() }), [])
  useEffect(() => {
    if (!aviso) return
    const fim = setTimeout(() => setAviso(null), 900)
    return () => clearTimeout(fim)
  }, [aviso])

  // Salva o ponto a cada 5 s, ao pausar, ao trocar de aba e ao sair.
  const salvar = useRef(() => {})
  useEffect(() => {
    salvar.current = () => {
      const el = refVideo.current
      if (!el || !el.duration || el.currentTime < 1) return
      ultimoSalvo.current = el.currentTime
      salvarProgresso(chave, el.currentTime, el.duration)
    }
  })
  useEffect(() => {
    const aoEsconder = () => document.hidden && salvar.current()
    const aoSair = () => salvar.current()
    document.addEventListener('visibilitychange', aoEsconder)
    addEventListener('pagehide', aoSair)
    return () => {
      document.removeEventListener('visibilitychange', aoEsconder)
      removeEventListener('pagehide', aoSair)
    }
  }, [])

  // Com o vídeo em cache, os metadados podem chegar antes de o React montar a tela e o
  // evento se perde. Por isso a preparação roda no evento e também na montagem.
  const preparado = useRef(null)
  const preparar = useCallback(() => {
    const el = refVideo.current
    if (el.readyState < 1 || preparado.current === el.currentSrc) return
    preparado.current = el.currentSrc
    setDuracao(el.duration)
    if (retomarEm.current) el.currentTime = retomarEm.current
    el.playbackRate = velocidade
    el.play().catch(() => setEsperando(false))
  }, [velocidade])

  useEffect(preparar, [preparar, url])

  const alternar = useCallback(() => {
    const el = refVideo.current
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }, [])

  const irPara = useCallback((segundo) => {
    const el = refVideo.current
    const limite = el.duration || Infinity
    el.currentTime = Math.min(Math.max(0, segundo), limite)
    setTempo(el.currentTime)
    setAcabou(false)
  }, [])

  const pular = useCallback(
    (segundos) => {
      irPara(refVideo.current.currentTime + segundos)
      avisar(segundos > 0 ? `+${segundos} s` : `${segundos} s`)
    },
    [irPara, avisar],
  )

  const mudarVolume = useCallback(
    (volume) => {
      const novo = Math.min(1, Math.max(0, volume))
      salvarPreferencias({ volume: novo, mudo: novo === 0 })
    },
    [salvarPreferencias],
  )

  const alternarSom = useCallback(() => {
    const { mudo, volume } = preferencias
    salvarPreferencias({ mudo: !mudo, volume: mudo && volume === 0 ? 0.5 : volume })
  }, [preferencias, salvarPreferencias])

  useEffect(() => {
    refVideo.current.volume = preferencias.volume
    refVideo.current.muted = preferencias.mudo
  }, [preferencias.volume, preferencias.mudo, url])

  const alternarTelaCheia = useCallback(async () => {
    const el = refVideo.current
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (caixa.current.requestFullscreen) {
        await caixa.current.requestFullscreen()
        await screen.orientation?.lock?.('landscape')
      } else el.webkitEnterFullscreen?.()
    } catch {
      // Computadores não travam a orientação da tela. Tudo certo.
    }
  }, [])

  useEffect(() => {
    const conferir = () => setCheia(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', conferir)
    return () => document.removeEventListener('fullscreenchange', conferir)
  }, [])

  const mudarLegenda = useCallback(
    (novo) => {
      setIdioma(novo)
      salvarPreferencias({ legenda: Boolean(novo) })
    },
    [salvarPreferencias],
  )

  function mudarQualidade(id) {
    retomarEm.current = refVideo.current.currentTime
    setReserva(false)
    setEsperando(true)
    setIndice(qualidades.findIndex((q) => q.id === id))
    salvarPreferencias({ qualidade: id })
  }

  const irParaProximo = useCallback(
    () => navegar(`/assistir/${item.id}/${episodio + 2}`, { replace: true }),
    [navegar, item.id, episodio],
  )

  const sair = useCallback(async () => {
    salvar.current()
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {})
    navegar(`/titulo/${item.id}`, { replace: true })
  }, [navegar, item.id])

  useEffect(() => {
    function aoTeclar(evento) {
      if (evento.ctrlKey || evento.metaKey || evento.altKey) return
      const tecla = evento.key.toLowerCase()
      const alvo = evento.target
      const emBotao = alvo.closest?.('button, a, input, label')
      const emBarra = alvo.type === 'range'

      const acoes = {
        k: alternar,
        j: () => pular(-PULO),
        l: () => pular(PULO),
        f: alternarTelaCheia,
        m: alternarSom,
        c: () => legendas.length && mudarLegenda(idioma ? null : legendas[0]),
        n: () => temProximo && irParaProximo(),
        escape: () => (painel ? setPainel(null) : !document.fullscreenElement && sair()),
        ...(!emBotao && { ' ': alternar }),
        ...(!emBarra && {
          arrowleft: () => pular(-PULO),
          arrowright: () => pular(PULO),
          arrowup: () => mudarVolume(preferencias.volume + 0.1),
          arrowdown: () => mudarVolume(preferencias.volume - 0.1),
        }),
      }
      mostrar()
      if (!acoes[tecla] || (painel && tecla !== 'escape')) return
      evento.preventDefault()
      acoes[tecla]()
    }
    addEventListener('keydown', aoTeclar)
    return () => removeEventListener('keydown', aoTeclar)
  })

  // Controles do sistema: fone de ouvido, tela bloqueada, teclado multimídia.
  useEffect(() => {
    const { mediaSession } = navigator
    if (!mediaSession) return
    mediaSession.metadata = new MediaMetadata({
      title: ep?.titulo ?? item.titulo,
      artist: ep ? item.titulo : item.direcao.join(', '),
      artwork: [
        { src: new URL(cena(ep?.cena ?? item.id), location.href).href, type: 'image/webp' },
      ],
    })
    const acoes = {
      play: alternar,
      pause: alternar,
      seekbackward: () => pular(-PULO),
      seekforward: () => pular(PULO),
      nexttrack: temProximo ? irParaProximo : null,
    }
    Object.entries(acoes).forEach(([nome, acao]) => mediaSession.setActionHandler(nome, acao))
    return () => {
      mediaSession.metadata = null
      Object.keys(acoes).forEach((nome) => mediaSession.setActionHandler(nome, null))
    }
  }, [item, ep, temProximo, alternar, pular, irParaProximo])

  function aoFalhar() {
    const el = refVideo.current
    if (el?.currentTime > 0) retomarEm.current = el.currentTime
    if (!navigator.onLine) setErro(true)
    else if (!reserva && indice < qualidades.length - 1) setIndice(indice + 1)
    else if (!reserva) setReserva(true)
    else setErro(true)
  }

  function tentarDeNovo() {
    setErro(false)
    setReserva(false)
    setEsperando(true)
    preparado.current = null
    refVideo.current?.load()
  }

  // Mouse: clique pausa, clique duplo abre a tela cheia.
  // Toque: um toque mostra os controles, dois toques no lado pulam 10 s.
  function aoClicarNaTela(evento) {
    if (painel) {
      setPainel(null)
      return
    }
    if (evento.pointerType !== 'touch') {
      alternar()
      return
    }
    const lado = evento.clientX < innerWidth / 2 ? -1 : 1
    const agora = Date.now()
    const duplo =
      agora - ultimoToque.current.quando < TOQUE_DUPLO && ultimoToque.current.lado === lado
    ultimoToque.current = { quando: agora, lado }
    if (duplo) pular(lado * PULO)
    else if (visivel) setVisivel(false)
    else mostrar()
  }

  const controlesVisiveis = visivel || !tocando || painel || acabou || erro
  const mudo = preferencias.mudo || preferencias.volume === 0

  return (
    <main
      ref={caixa}
      className={`player ${controlesVisiveis ? '' : 'player-limpo'}`}
      onPointerMove={(e) => e.pointerType === 'mouse' && mostrar()}
      style={{ '--cor': item.cor }}
    >
      <LuzAmbiente refVideo={refVideo} ligada={preferencias.luzAmbiente} />

      <video
        ref={refVideo}
        src={url}
        poster={cena(ep?.cena ?? item.id)}
        playsInline
        preload="auto"
        aria-label={ep ? `${item.titulo}, ${ep.titulo}` : item.titulo}
        onLoadedMetadata={preparar}
        onPlay={() => {
          setTocando(true)
          setAcabou(false)
          mostrar()
        }}
        onPause={() => {
          setTocando(false)
          salvar.current()
        }}
        onWaiting={() => setEsperando(true)}
        onPlaying={() => setEsperando(false)}
        onCanPlay={() => setEsperando(false)}
        onTimeUpdate={(e) => {
          const agora = e.currentTarget.currentTime
          setTempo(agora)
          if (Math.abs(agora - ultimoSalvo.current) >= SALVAR_A_CADA) salvar.current()
        }}
        onProgress={(e) => {
          const { buffered } = e.currentTarget
          if (buffered.length) setCarregado(buffered.end(buffered.length - 1))
        }}
        onEnded={() => {
          setAcabou(true)
          setPainel(null)
        }}
        onError={aoFalhar}
      />

      <div
        className="player-toque"
        onPointerUp={aoClicarNaTela}
        onDoubleClick={alternarTelaCheia}
      />

      {fala && !acabou && (
        <p className="player-legenda">
          <span>{fala}</span>
        </p>
      )}

      {esperando && !erro && !acabou && (
        <div className="player-espera" role="status">
          <span className="visually-hidden">Carregando</span>
        </div>
      )}

      {aviso && (
        <div className="player-aviso" key={aviso.id} aria-hidden="true">
          {aviso.texto}
        </div>
      )}

      {erro && (
        <div className="player-erro" role="alert">
          <h2>O vídeo não carregou</h2>
          <p>
            {navigator.onLine
              ? 'O servidor do Wikimedia Commons não respondeu ou o navegador não abre este formato.'
              : 'Você está sem internet. O ponto em que parou está salvo.'}
          </p>
          <div className="acoes">
            <button type="button" className="botao botao-cheio" onClick={tentarDeNovo}>
              Tentar de novo
            </button>
            <a className="botao botao-vazado" href={paginaNoCommons(video)}>
              Abrir no Commons
            </a>
          </div>
        </div>
      )}

      {acabou &&
        (temProximo ? (
          <ProximoEpisodio
            episodio={item.episodios[episodio + 1]}
            numero={episodio + 2}
            aoSeguir={irParaProximo}
            aoFicar={() => setAcabou(false)}
          />
        ) : (
          <FimDoFilme
            sugestoes={parecidosCom(item, itens, 3)}
            aoRever={() => {
              irPara(0)
              refVideo.current.play()
            }}
          />
        ))}

      <header className="player-topo">
        <button type="button" className="botao-icone" onClick={sair} aria-label="Sair do filme">
          <Icone nome="voltar" />
        </button>
        <p>
          <strong>{item.titulo}</strong>
          {ep && (
            <span>
              Ep. {episodio + 1}: {ep.titulo}
            </span>
          )}
        </p>
      </header>

      <div className="player-controles" onPointerDown={mostrar}>
        <BarraDeTempo tempo={tempo} duracao={duracao} carregado={carregado} aoBuscar={irPara} />
        <div className="player-linha">
          <button
            type="button"
            className="botao-icone botao-tocar"
            onClick={alternar}
            aria-label={tocando ? 'Pausar' : 'Tocar'}
          >
            <Icone nome={tocando ? 'pausar' : 'tocar'} tamanho={30} />
          </button>
          <button
            type="button"
            className="botao-icone"
            onClick={() => pular(-PULO)}
            aria-label="Voltar 10 segundos"
          >
            <Icone nome="recuar" />
          </button>
          <button
            type="button"
            className="botao-icone"
            onClick={() => pular(PULO)}
            aria-label="Avançar 10 segundos"
          >
            <Icone nome="avancar" />
          </button>
          <div className="player-volume">
            <button
              type="button"
              className="botao-icone"
              onClick={alternarSom}
              aria-label={mudo ? 'Ligar o som' : 'Desligar o som'}
            >
              <Icone nome={mudo ? 'mudo' : 'som'} />
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={mudo ? 0 : preferencias.volume}
              aria-label="Volume"
              style={{ '--visto': `${(mudo ? 0 : preferencias.volume) * 100}%` }}
              onChange={(e) => mudarVolume(Number(e.target.value))}
            />
          </div>
          <span className="player-relogio">
            {relogio(tempo)} <span>de {relogio(duracao)}</span>
          </span>

          <span className="player-vao" />

          {falhou && <span className="player-nota">Legenda indisponível agora</span>}
          {ep && (
            <button
              type="button"
              className="botao-icone"
              aria-expanded={painel === 'episodios'}
              aria-label="Episódios"
              title="Episódios"
              onClick={() => setPainel(painel === 'episodios' ? null : 'episodios')}
            >
              <Icone nome="serie" />
            </button>
          )}
          {temProximo && (
            <button
              type="button"
              className="botao-icone"
              onClick={irParaProximo}
              aria-label="Próximo episódio"
              title="Próximo episódio"
            >
              <Icone nome="proximo" />
            </button>
          )}
          {legendas.length > 0 && (
            <button
              type="button"
              className={`botao-icone ${idioma ? 'esta-ligado' : ''}`}
              aria-pressed={Boolean(idioma)}
              aria-label="Legenda"
              title="Legenda (C)"
              onClick={() => mudarLegenda(idioma ? null : legendas[0])}
            >
              <Icone nome="legenda" />
            </button>
          )}
          <button
            type="button"
            className="botao-icone"
            aria-expanded={painel === 'ajustes'}
            aria-controls="painel-de-ajustes"
            aria-label="Ajustes"
            title="Ajustes"
            onClick={() => setPainel(painel === 'ajustes' ? null : 'ajustes')}
          >
            <Icone nome="ajustes" />
          </button>
          {document.pictureInPictureEnabled && (
            <button
              type="button"
              className="botao-icone so-no-computador"
              aria-label="Janela flutuante"
              title="Janela flutuante"
              onClick={() =>
                document.pictureInPictureElement
                  ? document.exitPictureInPicture()
                  : refVideo.current.requestPictureInPicture().catch(() => {})
              }
            >
              <Icone nome="janela" />
            </button>
          )}
          <button
            type="button"
            className="botao-icone"
            onClick={alternarTelaCheia}
            aria-label={cheia ? 'Sair da tela cheia' : 'Tela cheia'}
            title="Tela cheia (F)"
          >
            <Icone nome={cheia ? 'sairTelaCheia' : 'telaCheia'} />
          </button>
        </div>
      </div>

      {painel === 'ajustes' && (
        <Ajustes
          qualidades={qualidades}
          qualidade={qualidades[indice].id}
          aoMudarQualidade={mudarQualidade}
          velocidade={velocidade}
          aoMudarVelocidade={(v) => {
            setVelocidade(v)
            refVideo.current.playbackRate = v
          }}
          legendas={legendas}
          legenda={idioma}
          aoMudarLegenda={mudarLegenda}
          luz={preferencias.luzAmbiente}
          aoMudarLuz={(luzAmbiente) => salvarPreferencias({ luzAmbiente })}
        />
      )}
      {painel === 'episodios' && (
        <div className="painel painel-episodios">
          <ListaDeEpisodios item={item} atual={episodio} resumida />
        </div>
      )}
    </main>
  )
}
