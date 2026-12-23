import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePerfil } from '../contexto/perfis'
import { anosDoItem, duracaoDoItem } from '../utils/formato'
import { cena } from '../utils/cena'
import { linkParaAssistir } from '../utils/assistir'
import { BotaoLista } from './Botoes'
import { Icone } from './Icone'
import { LuzDaTela, Tela } from './Tela'
import { TituloEsticado } from './TituloEsticado'

const DIA = 24 * 60 * 60 * 1000

export function Destaque({ itens }) {
  const { perfil } = usePerfil()
  const [posicao, setPosicao] = useState(() => Math.floor(Date.now() / DIA) % itens.length)
  const item = itens[posicao % itens.length]
  const { destino, rotulo } = linkParaAssistir(item, perfil.progresso)

  return (
    <section
      className="destaque"
      aria-label="Em destaque"
      style={{ '--cor': item.cor, '--proporcao': item.proporcao }}
    >
      <LuzDaTela key={`luz-${item.id}`} item={item} />
      <div className="destaque-grade">
        <div className="destaque-texto" key={item.id}>
          <TituloEsticado
            como="h1"
            texto={item.titulo}
            corpoMaximo={0.3}
            linhas={item.titulo.length > 12 ? 3 : 1}
          />
          <p className="destaque-dados">
            {anosDoItem(item)}, {duracaoDoItem(item)}, {item.generos.join(' e ').toLowerCase()}
          </p>
          <p className="destaque-sinopse">{item.sinopse}</p>
          <div className="acoes">
            <Link to={destino} className="botao botao-cheio">
              <Icone nome="tocar" tamanho={20} />
              {rotulo}
            </Link>
            <Link to={`/titulo/${item.id}`} className="botao botao-vazado">
              Ver detalhes
            </Link>
            <BotaoLista item={item} />
          </div>
        </div>
        <Tela key={`tela-${item.id}`} item={item} />
      </div>
      <div className="rolo" role="group" aria-label="Trocar o destaque">
        {itens.map((outro, i) => (
          <button
            key={outro.id}
            type="button"
            className="rolo-quadro"
            style={{ '--proporcao': outro.proporcao }}
            aria-label={outro.titulo}
            aria-current={outro.id === item.id}
            onClick={() => setPosicao(i)}
          >
            <img src={cena(outro.id)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  )
}
