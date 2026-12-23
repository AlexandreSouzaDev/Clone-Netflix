import { createContext, useContext } from 'react'

export const CORES = [
  { id: 'rosa', nome: 'Rosa', valor: '#ffb3c1' },
  { id: 'mostarda', nome: 'Mostarda', valor: '#eab64a' },
  { id: 'azul', nome: 'Azul', valor: '#86b9ec' },
  { id: 'menta', nome: 'Menta', valor: '#8fdcb5' },
  { id: 'tijolo', nome: 'Tijolo', valor: '#ec8a68' },
]

export const LIMITE_DE_PERFIS = 5

export const PREFERENCIAS_PADRAO = {
  volume: 1,
  mudo: false,
  qualidade: null,
  legenda: true,
  luzAmbiente: true,
}

export const corDoPerfil = (perfil) =>
  (CORES.find((cor) => cor.id === perfil?.cor) ?? CORES[0]).valor

export const PerfilContexto = createContext(null)

export function usePerfil() {
  return useContext(PerfilContexto)
}
