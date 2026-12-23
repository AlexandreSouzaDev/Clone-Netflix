import { Link } from 'react-router-dom'
import { anosDoItem, duracaoDoItem } from '../utils/formato'
import { cena } from '../utils/cena'
import { BotaoLista } from './Botoes'
import { TituloEsticado } from './TituloEsticado'

const linhasDoTitulo = (texto) => (texto.length <= 12 ? 1 : texto.length <= 23 ? 2 : 3)

export function Cartaz({ item }) {
  const { lugar = 'base', tinta = 'clara' } = item.cartaz ?? {}
  const linhas = linhasDoTitulo(item.titulo)
  const altura = linhas === 1 ? 0.28 : linhas === 2 ? 0.22 : 0.18

  return (
    <article className="cartaz" style={{ '--proporcao': item.proporcao, '--cor': item.cor }}>
      <Link to={`/titulo/${item.id}`} className={`cartaz-quadro no-${lugar} tinta-${tinta}`}>
        <img src={cena(item.id)} alt="" loading="lazy" decoding="async" />
        <TituloEsticado texto={item.titulo} linhas={linhas} corpoMaximo={altura / item.proporcao} />
      </Link>
      <div className="cartaz-legenda">
        <span>
          {anosDoItem(item)}, {duracaoDoItem(item)}
        </span>
        <BotaoLista item={item} compacto />
      </div>
    </article>
  )
}

export function CartazContinuar({ item, episodio, registro, aoRemover, percentual }) {
  const ep = episodio == null ? null : item.episodios[episodio]
  const destino = ep ? `/assistir/${item.id}/${episodio + 1}` : `/assistir/${item.id}`
  const resta = Math.max(1, Math.round((registro.d - registro.t) / 60))

  return (
    <article className="cartaz" style={{ '--proporcao': item.proporcao, '--cor': item.cor }}>
      <Link to={destino} className="cartaz-quadro no-base tinta-clara cartaz-continuar">
        <img src={cena(ep?.cena ?? item.id)} alt="" loading="lazy" decoding="async" />
        <TituloEsticado
          texto={item.titulo}
          linhas={linhasDoTitulo(item.titulo)}
          corpoMaximo={0.18 / item.proporcao}
        />
        <span className="cartaz-progresso">
          <span style={{ width: `${percentual}%` }} />
        </span>
      </Link>
      <div className="cartaz-legenda">
        <span>{ep ? `Ep. ${episodio + 1}: ${ep.titulo}` : `Faltam ${resta} min`}</span>
        <BotaoRemover titulo={item.titulo} aoClicar={aoRemover} />
      </div>
    </article>
  )
}

function BotaoRemover({ titulo, aoClicar }) {
  return (
    <button
      type="button"
      className="botao-miudo"
      onClick={aoClicar}
      aria-label={`Tirar ${titulo} da fila`}
    >
      Tirar
    </button>
  )
}
