import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { corDoPerfil, usePerfil } from '../contexto/perfis'
import { useInstalar } from '../utils/useInstalar'
import { Assento, Marca } from './Assento'
import { Icone } from './Icone'

const PAGINAS = [
  { para: '/inicio', nome: 'Início', icone: 'casa' },
  { para: '/filmes', nome: 'Filmes', icone: 'filme' },
  { para: '/series', nome: 'Séries', icone: 'serie' },
  { para: '/minha-lista', nome: 'Minha lista', icone: 'lista' },
]

export function Topo() {
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const conferir = () => setRolou(scrollY > 24)
    conferir()
    addEventListener('scroll', conferir, { passive: true })
    return () => removeEventListener('scroll', conferir)
  }, [])

  return (
    <header className={`topo ${rolou ? 'topo-solido' : ''}`}>
      <Link to="/inicio" aria-label="Poltrona, página inicial">
        <Marca />
      </Link>
      <nav className="topo-nav" aria-label="Principal">
        {PAGINAS.map(({ para, nome }) => (
          <NavLink key={para} to={para}>
            {nome}
          </NavLink>
        ))}
      </nav>
      <div className="topo-acoes">
        <Sorteio />
        <Link to="/busca" className="botao-icone" aria-label="Buscar" title="Buscar">
          <Icone nome="busca" />
        </Link>
        <MenuDoPerfil />
      </div>
    </header>
  )
}

function Sorteio() {
  const { itens } = usePerfil()
  const navegar = useNavigate()
  const sortear = () => navegar(`/titulo/${itens[Math.floor(Math.random() * itens.length)].id}`)
  return (
    <button type="button" className="botao-icone sorteio" onClick={sortear} title="Escolhe por mim">
      <Icone nome="sorteio" />
      <span>Escolhe por mim</span>
    </button>
  )
}

function MenuDoPerfil() {
  const { perfil, sair } = usePerfil()
  const [aberto, setAberto] = useState(false)
  const caixa = useRef(null)
  const { podeInstalar, instalar } = useInstalar()
  const navegar = useNavigate()

  useEffect(() => {
    if (!aberto) return
    const fora = (e) => !caixa.current?.contains(e.target) && setAberto(false)
    const esc = (e) => {
      if (e.key !== 'Escape') return
      setAberto(false)
      caixa.current?.querySelector('button').focus()
    }
    document.addEventListener('pointerdown', fora)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', fora)
      document.removeEventListener('keydown', esc)
    }
  }, [aberto])

  function trocar() {
    sair()
    navegar('/perfis')
  }

  return (
    <div className="menu-perfil" ref={caixa}>
      <button
        type="button"
        className="menu-perfil-botao"
        aria-expanded={aberto}
        aria-controls="menu-do-perfil"
        aria-label={`Perfil de ${perfil.nome}`}
        style={{ '--assento': corDoPerfil(perfil) }}
        onClick={() => setAberto(!aberto)}
      >
        <Assento />
      </button>
      {aberto && (
        <div className="menu-perfil-lista" id="menu-do-perfil">
          <p>
            {perfil.nome}
            <small>
              Poltrona {perfil.lugar}
              {perfil.infantil ? ', perfil infantil' : ''}
            </small>
          </p>
          <button type="button" onClick={trocar}>
            Trocar de perfil
          </button>
          {podeInstalar && (
            <button type="button" onClick={instalar}>
              Instalar o app
            </button>
          )}
          <Link to="/creditos" onClick={() => setAberto(false)}>
            Créditos e licenças
          </Link>
        </div>
      )}
    </div>
  )
}

export function BarraInferior() {
  return (
    <nav className="barra-inferior" aria-label="Principal, no celular">
      {PAGINAS.map(({ para, nome, icone }) => (
        <NavLink key={para} to={para}>
          <Icone nome={icone} />
          {nome}
        </NavLink>
      ))}
    </nav>
  )
}
