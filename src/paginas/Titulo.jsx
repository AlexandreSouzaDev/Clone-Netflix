import { Link, useParams } from 'react-router-dom'
import { BotaoCompartilhar, BotaoCurtir, BotaoLista } from '../componentes/Botoes'
import { Cartaz } from '../componentes/Cartaz'
import { Fileira } from '../componentes/Fileira'
import { Icone } from '../componentes/Icone'
import { ListaDeEpisodios } from '../componentes/ListaDeEpisodios'
import { LuzDaTela, Tela } from '../componentes/Tela'
import { TituloEsticado } from '../componentes/TituloEsticado'
import { usePerfil } from '../contexto/perfis'
import { parecidosCom } from '../dados/fileiras'
import { linkParaAssistir } from '../utils/assistir'
import { paginaNoCommons } from '../utils/commons'
import { anosDoItem, duracaoDoItem } from '../utils/formato'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'
import { NaoEncontrado } from './NaoEncontrado'

const IDIOMAS = { 'pt-br': 'português', pt: 'português', en: 'inglês' }

export function Titulo() {
  const { id } = useParams()
  const { itens, perfil } = usePerfil()
  const item = itens.find((i) => i.id === id)
  useTituloDaPagina(item?.titulo ?? 'Não encontrado')

  if (!item) return <NaoEncontrado />

  const { destino, rotulo } = linkParaAssistir(item, perfil.progresso)
  const parecidos = parecidosCom(item, itens)

  return (
    <article className="ficha" style={{ '--cor': item.cor, '--proporcao': item.proporcao }}>
      <LuzDaTela key={`luz-${id}`} item={item} />
      <div className="ficha-topo">
        <Tela key={id} item={item} />
        <TituloEsticado
          como="h1"
          texto={item.titulo}
          corpoMaximo={item.titulo.length > 14 ? 0.1 : 0.15}
          linhas={item.titulo.length > 24 ? 2 : 1}
        />
      </div>

      <div className="ficha-corpo">
        <div className="ficha-texto">
          <p className="dados">
            {anosDoItem(item)}, {duracaoDoItem(item)}, {item.pais}
          </p>
          <p className="ficha-sinopse">{item.sinopse}</p>
          {item.aviso && <p className="ficha-aviso">{item.aviso}</p>}
          <div className="acoes">
            <Link to={destino} className="botao botao-cheio botao-grande">
              <Icone nome="tocar" tamanho={20} />
              {rotulo}
            </Link>
            <BotaoLista item={item} />
            <BotaoCurtir item={item} />
            <BotaoCompartilhar titulo={item.titulo} />
          </div>
        </div>
        <dl className="ficha-dados">
          <Dado nome="Título original" valor={item.original !== item.titulo && item.original} />
          <Dado nome="Direção" valor={item.direcao.join(', ')} />
          <Dado nome="Elenco" valor={item.elenco.join(', ')} />
          <Dado nome="Gênero" valor={item.generos.join(', ')} />
          <Dado nome="Idioma" valor={item.idioma} />
          <Dado nome="Legendas" valor={(item.legendas ?? []).map((l) => IDIOMAS[l]).join(' e ')} />
          <Dado
            nome="Licença"
            valor={item.credito ? `${item.licenca}, ${item.credito}` : item.licenca}
          />
          {item.video && (
            <Dado
              nome="Arquivo"
              valor={<a href={paginaNoCommons(item.video)}>Ver no Wikimedia Commons</a>}
            />
          )}
        </dl>
      </div>

      {item.tipo === 'serie' && (
        <section className="ficha-episodios" aria-labelledby="episodios">
          <h2 id="episodios">Episódios</h2>
          <ListaDeEpisodios item={item} />
        </section>
      )}

      {parecidos.length > 0 && (
        <Fileira titulo="Para ver em seguida">
          {parecidos.map((outro) => (
            <li key={outro.id}>
              <Cartaz item={outro} />
            </li>
          ))}
        </Fileira>
      )}
    </article>
  )
}

function Dado({ nome, valor }) {
  if (!valor) return null
  return (
    <div>
      <dt>{nome}</dt>
      <dd>{valor}</dd>
    </div>
  )
}
