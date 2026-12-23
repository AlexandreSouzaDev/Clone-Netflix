import { useState } from 'react'
import { usePerfil } from '../contexto/perfis'
import { Icone } from './Icone'

export function BotaoLista({ item, compacto = false }) {
  const { perfil, alternarLista } = usePerfil()
  if (!perfil) return null

  const naLista = perfil.lista.includes(item.id)
  const acao = naLista ? 'Tirar da minha lista' : 'Pôr na minha lista'

  if (compacto) {
    return (
      <button
        type="button"
        className="botao-icone"
        aria-pressed={naLista}
        aria-label={`${item.titulo} na minha lista`}
        title={acao}
        onClick={() => alternarLista(item.id)}
      >
        <Icone nome={naLista ? 'certo' : 'mais'} tamanho={20} />
      </button>
    )
  }

  return (
    <button type="button" className="botao botao-vazado" onClick={() => alternarLista(item.id)}>
      <Icone nome={naLista ? 'certo' : 'mais'} tamanho={20} />
      {naLista ? 'Na minha lista' : 'Minha lista'}
    </button>
  )
}

export function BotaoCurtir({ item }) {
  const { perfil, alternarCurtida } = usePerfil()
  const curtido = perfil?.curtidos.includes(item.id) ?? false
  return (
    <button
      type="button"
      className={`botao-icone botao-icone-grande ${curtido ? 'esta-curtido' : ''}`}
      aria-pressed={curtido}
      aria-label={`Gostei de ${item.titulo}`}
      title="Gostei"
      onClick={() => alternarCurtida(item.id)}
    >
      <Icone nome="curtir" />
    </button>
  )
}

export function BotaoCompartilhar({ titulo }) {
  const [copiado, setCopiado] = useState(false)

  async function compartilhar() {
    const dados = { title: `${titulo} na Poltrona`, url: location.href }
    try {
      if (navigator.share) {
        await navigator.share(dados)
        return
      }
      await navigator.clipboard.writeText(dados.url)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      // A pessoa fechou a janela de compartilhar.
    }
  }

  return (
    <>
      <button
        type="button"
        className="botao-icone botao-icone-grande"
        aria-label="Compartilhar"
        title="Compartilhar"
        onClick={compartilhar}
      >
        <Icone nome={copiado ? 'certo' : 'enviar'} />
      </button>
      <span className="visually-hidden" role="status">
        {copiado ? 'Link copiado' : ''}
      </span>
    </>
  )
}
