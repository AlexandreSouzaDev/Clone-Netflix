import { useEffect, useRef, useState } from 'react'
import { CORES } from '../contexto/perfis'
import { Assento } from './Assento'

export function FormularioDePerfil({ perfil, lugar, aoSalvar, aoExcluir, aoFechar }) {
  const dialogo = useRef(null)
  const [nome, setNome] = useState(perfil.nome ?? '')
  const [cor, setCor] = useState(perfil.cor ?? 'rosa')
  const [infantil, setInfantil] = useState(perfil.infantil ?? false)
  const [erro, setErro] = useState('')
  const [confirmando, setConfirmando] = useState(false)

  useEffect(() => {
    const el = dialogo.current
    el.showModal()
    return () => el.close()
  }, [])

  function enviar(evento) {
    evento.preventDefault()
    if (!nome.trim()) {
      setErro('Escreva um nome para o perfil.')
      return
    }
    aoSalvar({ nome: nome.trim(), cor, infantil })
  }

  const titulo = perfil.id
    ? `Editar ${perfil.nome}`
    : lugar
      ? `A poltrona ${lugar} é sua`
      : 'Novo perfil'
  const corEscolhida = CORES.find((c) => c.id === cor).valor

  return (
    <dialog
      ref={dialogo}
      className="dialogo"
      aria-labelledby="titulo-do-perfil"
      style={{ '--assento': corEscolhida }}
      onCancel={(e) => {
        e.preventDefault()
        aoFechar()
      }}
    >
      <form onSubmit={enviar} noValidate>
        <Assento />
        <h2 id="titulo-do-perfil">{titulo}</h2>

        <label htmlFor="nome-do-perfil">Nome</label>
        <input
          id="nome-do-perfil"
          type="text"
          value={nome}
          maxLength={18}
          autoComplete="off"
          autoFocus
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? 'erro-do-nome' : undefined}
          onChange={(e) => {
            setNome(e.target.value)
            setErro('')
          }}
        />
        {erro && (
          <p className="erro" id="erro-do-nome">
            {erro}
          </p>
        )}

        <fieldset>
          <legend>Cor da poltrona</legend>
          <div className="cores">
            {CORES.map((opcao) => (
              <label key={opcao.id} style={{ '--amostra': opcao.valor }}>
                <input
                  type="radio"
                  name="cor"
                  value={opcao.id}
                  checked={cor === opcao.id}
                  onChange={() => setCor(opcao.id)}
                />
                <span className="visually-hidden">{opcao.nome}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="marcar">
          <input
            type="checkbox"
            checked={infantil}
            onChange={(e) => setInfantil(e.target.checked)}
          />
          <span>
            Perfil infantil
            <small>Mostra só os títulos livres para qualquer idade.</small>
          </span>
        </label>

        <div className="acoes">
          <button type="submit" className="botao botao-cheio">
            {perfil.id ? 'Salvar' : 'Criar perfil'}
          </button>
          <button type="button" className="botao botao-vazado" onClick={aoFechar}>
            Cancelar
          </button>
        </div>

        {aoExcluir &&
          (confirmando ? (
            <p className="excluir">
              A lista e o ponto dos filmes deste perfil somem junto.
              <button type="button" className="botao botao-perigo" onClick={aoExcluir}>
                Excluir {perfil.nome}
              </button>
            </p>
          ) : (
            <button type="button" className="botao-miudo" onClick={() => setConfirmando(true)}>
              Excluir perfil
            </button>
          ))}
      </form>
    </dialog>
  )
}
