import { useCallback, useEffect, useMemo, useState } from 'react'
import { catalogo } from '../dados/catalogo'
import { gravar, ler } from '../utils/armazenamento'
import { LIMITE_DE_PERFIS, PerfilContexto, PREFERENCIAS_PADRAO } from './perfis'

const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

const perfilVazio = (dados) => ({
  id: novoId(),
  lista: [],
  curtidos: [],
  progresso: {},
  preferencias: PREFERENCIAS_PADRAO,
  ...dados,
})

export function PerfilProvider({ children }) {
  const [perfis, setPerfis] = useState(() => ler('perfis', []))
  const [ativoId, setAtivoId] = useState(() => ler('ativo', null))

  useEffect(() => gravar('perfis', perfis), [perfis])
  useEffect(() => gravar('ativo', ativoId), [ativoId])

  const perfil = perfis.find((p) => p.id === ativoId) ?? null

  const alterar = useCallback((id, mudanca) => {
    setPerfis((atuais) =>
      atuais.map((p) =>
        p.id === id ? { ...p, ...(typeof mudanca === 'function' ? mudanca(p) : mudanca) } : p,
      ),
    )
  }, [])

  const criar = useCallback(
    (dados) => {
      const novo = perfilVazio(dados)
      setPerfis((atuais) => (atuais.length < LIMITE_DE_PERFIS ? [...atuais, novo] : atuais))
      return novo.id
    },
    [setPerfis],
  )

  const excluir = useCallback((id) => {
    setPerfis((atuais) => atuais.filter((p) => p.id !== id))
    setAtivoId((atual) => (atual === id ? null : atual))
  }, [])

  const alternarNa = useCallback(
    (campo, itemId) =>
      alterar(ativoId, (p) => ({
        [campo]: p[campo].includes(itemId)
          ? p[campo].filter((id) => id !== itemId)
          : [itemId, ...p[campo]],
      })),
    [alterar, ativoId],
  )

  const salvarProgresso = useCallback(
    (chave, t, d) =>
      alterar(ativoId, (p) => ({
        progresso: {
          ...p.progresso,
          [chave]: { t: Math.floor(t), d: Math.floor(d), quando: Date.now() },
        },
      })),
    [alterar, ativoId],
  )

  const esquecerProgresso = useCallback(
    (itemId) =>
      alterar(ativoId, (p) => ({
        progresso: Object.fromEntries(
          Object.entries(p.progresso).filter(([chave]) => chave.split(':')[0] !== itemId),
        ),
      })),
    [alterar, ativoId],
  )

  const salvarPreferencias = useCallback(
    (mudanca) => alterar(ativoId, (p) => ({ preferencias: { ...p.preferencias, ...mudanca } })),
    [alterar, ativoId],
  )

  // Perfil infantil só enxerga os títulos livres.
  const itens = useMemo(
    () => (perfil?.infantil ? catalogo.filter((item) => item.infantil) : catalogo),
    [perfil?.infantil],
  )

  const valor = useMemo(
    () => ({
      perfis,
      perfil,
      itens,
      entrar: setAtivoId,
      sair: () => setAtivoId(null),
      criar,
      alterar,
      excluir,
      alternarLista: (id) => alternarNa('lista', id),
      alternarCurtida: (id) => alternarNa('curtidos', id),
      salvarProgresso,
      esquecerProgresso,
      salvarPreferencias,
    }),
    [
      perfis,
      perfil,
      itens,
      criar,
      alterar,
      excluir,
      alternarNa,
      salvarProgresso,
      esquecerProgresso,
      salvarPreferencias,
    ],
  )

  return <PerfilContexto.Provider value={valor}>{children}</PerfilContexto.Provider>
}
