import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Assento, Marca } from '../componentes/Assento'
import { FormularioDePerfil } from '../componentes/FormularioDePerfil'
import { Icone } from '../componentes/Icone'
import { corDoPerfil, LIMITE_DE_PERFIS, usePerfil } from '../contexto/perfis'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

export function Perfis() {
  const { perfis, entrar, criar, alterar, excluir } = usePerfil()
  const navegar = useNavigate()
  const { state } = useLocation()
  const [editando, setEditando] = useState(false)
  // null: fechado, {}: perfil novo, perfil: edição
  const [formulario, setFormulario] = useState(() =>
    perfis.length === 0 || state?.lugar ? {} : null,
  )
  useTituloDaPagina('Quem vai assistir?')

  function sentar(id) {
    entrar(id)
    navegar(state?.de ?? '/inicio', { replace: true })
  }

  function salvar(dados) {
    if (formulario.id) {
      alterar(formulario.id, dados)
      setFormulario(null)
      return
    }
    sentar(criar({ ...dados, lugar: state?.lugar ?? `B${perfis.length + 4}` }))
  }

  function apagar() {
    excluir(formulario.id)
    setFormulario(null)
    if (perfis.length === 1) setEditando(false)
  }

  const cheio = perfis.length >= LIMITE_DE_PERFIS

  return (
    <div className="pagina-perfis">
      <header className="sala-topo">
        <Link to="/" aria-label="Poltrona, entrada">
          <Marca />
        </Link>
        {perfis.length > 0 && (
          <button
            type="button"
            className="botao botao-vazado"
            onClick={() => setEditando(!editando)}
          >
            {editando ? 'Pronto' : 'Editar perfis'}
          </button>
        )}
      </header>
      <main>
        <h1>{editando ? 'Qual perfil você quer editar?' : 'Quem vai assistir?'}</h1>
        <ul className="fila-de-perfis">
          {perfis.map((perfil) => (
            <li key={perfil.id}>
              <button
                type="button"
                className="perfil"
                style={{ '--assento': corDoPerfil(perfil) }}
                onClick={() => (editando ? setFormulario(perfil) : sentar(perfil.id))}
              >
                <span className="perfil-assento">
                  <Assento />
                  {editando && <Icone nome="editar" tamanho={28} />}
                </span>
                <strong>{perfil.nome}</strong>
                <small>
                  {perfil.lugar}
                  {perfil.infantil && ', infantil'}
                </small>
              </button>
            </li>
          ))}
          {!cheio && !editando && (
            <li>
              <button
                type="button"
                className="perfil perfil-novo"
                onClick={() => setFormulario({})}
              >
                <span className="perfil-assento">
                  <Assento />
                  <Icone nome="mais" tamanho={28} />
                </span>
                <strong>Novo perfil</strong>
                <small>Lugar vago</small>
              </button>
            </li>
          )}
        </ul>
      </main>

      {formulario && (
        <FormularioDePerfil
          perfil={formulario}
          lugar={formulario.lugar ?? state?.lugar}
          aoSalvar={salvar}
          aoExcluir={formulario.id ? apagar : null}
          aoFechar={() => setFormulario(null)}
        />
      )}
    </div>
  )
}
