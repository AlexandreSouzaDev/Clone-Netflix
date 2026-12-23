import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mural } from '../componentes/Mural'
import { usePerfil } from '../contexto/perfis'
import { temLegendaEmPortugues } from '../dados/fileiras'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

const EPOCAS = [
  { id: 'mudo', nome: 'Até 1929', filtro: (f) => f.ano < 1930 },
  { id: 'falado', nome: '1930 a 1959', filtro: (f) => f.ano >= 1930 && f.ano < 1960 },
  { id: 'atual', nome: 'De 2000 para cá', filtro: (f) => f.ano >= 2000 },
]
const DURACOES = [
  { id: 'curta', nome: 'Até 15 min', filtro: (f) => f.duracao <= 900 },
  { id: 'media', nome: '15 min a 1h15', filtro: (f) => f.duracao > 900 && f.duracao <= 4500 },
  { id: 'longa', nome: 'Mais de 1h15', filtro: (f) => f.duracao > 4500 },
]
const ORDENS = [
  { id: 'novos', nome: 'Mais novos', compara: (a, b) => b.ano - a.ano },
  { id: 'antigos', nome: 'Mais antigos', compara: (a, b) => a.ano - b.ano },
  { id: 'curtos', nome: 'Mais curtos', compara: (a, b) => a.duracao - b.duracao },
  { id: 'az', nome: 'De A a Z', compara: (a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR') },
]

export function Filmes() {
  const { itens } = usePerfil()
  const [filtros, setFiltros] = useSearchParams()
  useTituloDaPagina('Filmes')

  const filmes = useMemo(() => itens.filter((item) => item.tipo === 'filme'), [itens])
  const generos = useMemo(
    () =>
      [...new Set(filmes.flatMap((f) => f.generos))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [filmes],
  )

  const genero = filtros.get('genero')
  const epoca = EPOCAS.find((e) => e.id === filtros.get('epoca'))
  const duracao = DURACOES.find((d) => d.id === filtros.get('duracao'))
  const ordem = ORDENS.find((o) => o.id === filtros.get('ordem')) ?? ORDENS[0]
  const legendado = filtros.get('legenda') === 'pt'

  function mudar(nome, valor) {
    const novos = new URLSearchParams(filtros)
    if (valor) novos.set(nome, valor)
    else novos.delete(nome)
    setFiltros(novos, { replace: true })
  }

  const resultado = filmes
    .filter((f) => !genero || f.generos.includes(genero))
    .filter((f) => !epoca || epoca.filtro(f))
    .filter((f) => !duracao || duracao.filtro(f))
    .filter((f) => !legendado || temLegendaEmPortugues(f))
    .sort(ordem.compara)

  return (
    <div className="pagina">
      <h1>Filmes</h1>
      <div className="filtros">
        <div className="generos" role="group" aria-label="Gênero">
          <button type="button" aria-pressed={!genero} onClick={() => mudar('genero', '')}>
            Todos
          </button>
          {generos.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={genero === g}
              onClick={() => mudar('genero', g)}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="seletores">
          <Seletor
            rotulo="Época"
            vazio="Qualquer época"
            opcoes={EPOCAS}
            valor={epoca?.id}
            aoMudar={(v) => mudar('epoca', v)}
          />
          <Seletor
            rotulo="Duração"
            vazio="Qualquer duração"
            opcoes={DURACOES}
            valor={duracao?.id}
            aoMudar={(v) => mudar('duracao', v)}
          />
          <Seletor
            rotulo="Ordem"
            opcoes={ORDENS}
            valor={ordem.id}
            aoMudar={(v) => mudar('ordem', v)}
          />
          <label className="marcar">
            <input
              type="checkbox"
              checked={legendado}
              onChange={(e) => mudar('legenda', e.target.checked ? 'pt' : '')}
            />
            <span>Com legenda em português</span>
          </label>
        </div>
      </div>
      <p className="contagem" role="status">
        {resultado.length === 1 ? '1 filme' : `${resultado.length} filmes`}
      </p>
      {resultado.length ? (
        <Mural itens={resultado} />
      ) : (
        <div className="vazio">
          <p>Nenhum filme passa por todos esses filtros juntos.</p>
          <button
            type="button"
            className="botao botao-cheio"
            onClick={() => setFiltros({}, { replace: true })}
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  )
}

function Seletor({ rotulo, vazio, opcoes, valor = '', aoMudar }) {
  return (
    <label className="seletor">
      <span className="visually-hidden">{rotulo}</span>
      <select value={valor} onChange={(e) => aoMudar(e.target.value)}>
        {vazio && <option value="">{vazio}</option>}
        {opcoes.map((o) => (
          <option key={o.id} value={o.id}>
            {o.nome}
          </option>
        ))}
      </select>
    </label>
  )
}
