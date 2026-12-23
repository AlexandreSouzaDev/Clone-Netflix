import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icone } from '../componentes/Icone'
import { cena } from '../utils/cena'

const CONTAGEM = 8

export function ProximoEpisodio({ episodio, numero, aoSeguir, aoFicar }) {
  const [restam, setRestam] = useState(CONTAGEM)

  useEffect(() => {
    if (restam <= 0) {
      aoSeguir()
      return
    }
    const tique = setTimeout(() => setRestam(restam - 1), 1000)
    return () => clearTimeout(tique)
  }, [restam, aoSeguir])

  return (
    <div className="fim">
      <img src={cena(episodio.cena)} alt="" />
      <div>
        <p role="status">Próximo episódio em {restam} s</p>
        <h2>
          {numero}. {episodio.titulo}
        </h2>
        <div className="acoes">
          <button type="button" className="botao botao-cheio" autoFocus onClick={aoSeguir}>
            <Icone nome="tocar" tamanho={20} />
            Assistir agora
          </button>
          <button type="button" className="botao botao-vazado" onClick={aoFicar}>
            Ficar aqui
          </button>
        </div>
      </div>
    </div>
  )
}

export function FimDoFilme({ sugestoes, aoRever }) {
  return (
    <div className="fim fim-do-filme">
      <h2>E agora?</h2>
      <ul>
        {sugestoes.map((item) => (
          <li key={item.id} style={{ '--proporcao': item.proporcao }}>
            <Link to={`/titulo/${item.id}`} replace>
              <img src={cena(item.id)} alt="" />
              {item.titulo}
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="botao botao-vazado" onClick={aoRever}>
        <Icone nome="recuar" tamanho={20} />
        Ver de novo
      </button>
    </div>
  )
}
