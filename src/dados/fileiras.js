import { catalogo } from './catalogo'

const doGenero =
  (...nomes) =>
  (item) =>
    item.generos.some((g) => nomes.includes(g))

const QUINZE_MINUTOS = 15 * 60
const PASTELAO = ['Charles Chaplin', 'Buster Keaton', 'Harold Lloyd']

export const fileiras = [
  {
    id: 'curtas',
    titulo: 'Cabem no intervalo',
    nota: 'Até 15 minutos',
    filtro: (item) => item.tipo === 'filme' && item.duracao <= QUINZE_MINUTOS,
  },
  {
    id: 'pastelao',
    titulo: 'Reis do tombo',
    nota: 'Chaplin, Keaton e Lloyd',
    filtro: (item) => item.elenco.some((nome) => PASTELAO.includes(nome)),
  },
  {
    id: 'escuro',
    titulo: 'De luz apagada',
    nota: 'Terror e suspense',
    filtro: doGenero('Terror', 'Suspense'),
  },
  {
    id: 'brasil',
    titulo: 'Feitos no Brasil',
    nota: 'De 1925 a 1931',
    filtro: (item) => item.pais === 'Brasil',
  },
  {
    id: 'animacao',
    titulo: 'Animação',
    nota: 'Curtas do estúdio Blender',
    filtro: doGenero('Animação'),
  },
  {
    id: 'legendados',
    titulo: 'Com legenda em português',
    filtro: (item) => temLegendaEmPortugues(item),
  },
  {
    id: 'fantastico',
    titulo: 'Outros mundos',
    nota: 'Ficção científica e fantasia',
    filtro: doGenero('Ficção científica', 'Fantasia'),
  },
  {
    id: 'romance',
    titulo: 'Alguém vai se apaixonar',
    filtro: doGenero('Romance'),
  },
]

export const destaques = [
  'nosferatu',
  'viagem-a-lua',
  'spring',
  'o-circo',
  'limite',
  'caligari',
  'jejum-de-amor',
  'sintel',
]

export function temLegendaEmPortugues(item) {
  return (item.legendas ?? []).some((codigo) => codigo.startsWith('pt'))
}

export function parecidosCom(item, itens = catalogo, quantos = 8) {
  const pontos = (outro) =>
    outro.generos.filter((g) => item.generos.includes(g)).length * 3 +
    outro.direcao.filter((d) => item.direcao.includes(d)).length * 4 +
    outro.elenco.filter((e) => item.elenco.includes(e)).length * 2 +
    (outro.pais === item.pais ? 1 : 0) +
    (Math.abs(outro.ano - item.ano) <= 10 ? 1 : 0)

  return itens
    .filter((outro) => outro.id !== item.id)
    .map((outro) => ({ outro, nota: pontos(outro) }))
    .filter(({ nota }) => nota >= 3)
    .sort((a, b) => b.nota - a.nota)
    .slice(0, quantos)
    .map(({ outro }) => outro)
}
