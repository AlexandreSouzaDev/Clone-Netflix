import { Link } from 'react-router-dom'
import { usePerfil } from '../contexto/perfis'
import { cena } from '../utils/cena'
import { duracaoPorExtenso } from '../utils/formato'
import { chaveDe, porcentagem } from '../utils/progresso'
import { Icone } from './Icone'

export function ListaDeEpisodios({ item, resumida = false, atual = null }) {
  const { perfil } = usePerfil()

  return (
    <ol className={`episodios ${resumida ? 'episodios-resumidos' : ''}`}>
      {item.episodios.map((ep, i) => {
        const visto = porcentagem(perfil?.progresso[chaveDe(item.id, i)])
        return (
          <li key={ep.original}>
            <Link
              to={`/assistir/${item.id}/${i + 1}`}
              replace={atual != null}
              aria-current={atual === i || undefined}
            >
              <span className="episodio-cena">
                <img src={cena(ep.cena)} alt="" loading="lazy" />
                <Icone nome="tocar" />
                {visto > 0 && (
                  <span className="cartaz-progresso">
                    <span style={{ width: `${visto}%` }} />
                  </span>
                )}
              </span>
              <span className="episodio-texto">
                <strong>
                  {i + 1}. {ep.titulo}
                </strong>
                <small>
                  {ep.original !== ep.titulo && `${ep.original}, `}
                  {ep.ano}, {duracaoPorExtenso(ep.duracao)}
                </small>
                {!resumida && <span className="episodio-sinopse">{ep.sinopse}</span>}
              </span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
