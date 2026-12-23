import { Link } from 'react-router-dom'
import { BotaoLista } from '../componentes/Botoes'
import { Icone } from '../componentes/Icone'
import { ListaDeEpisodios } from '../componentes/ListaDeEpisodios'
import { TituloEsticado } from '../componentes/TituloEsticado'
import { usePerfil } from '../contexto/perfis'
import { linkParaAssistir } from '../utils/assistir'
import { anosDoItem } from '../utils/formato'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

export function Series() {
  const { itens, perfil } = usePerfil()
  useTituloDaPagina('Séries')
  const series = itens.filter((item) => item.tipo === 'serie')

  return (
    <div className="pagina">
      <h1>Séries</h1>
      {series.map((serie) => {
        const { destino, rotulo } = linkParaAssistir(serie, perfil.progresso)
        return (
          <section key={serie.id} className="serie" style={{ '--cor': serie.cor }}>
            <div className="serie-texto">
              <Link to={`/titulo/${serie.id}`}>
                <TituloEsticado como="h2" texto={serie.titulo} corpoMaximo={0.17} linhas={2} />
              </Link>
              <p className="dados">
                {anosDoItem(serie)}, {serie.episodios.length} episódios
              </p>
              <p>{serie.sinopse}</p>
              <div className="acoes">
                <Link to={destino} className="botao botao-cheio">
                  <Icone nome="tocar" tamanho={20} />
                  {rotulo}
                </Link>
                <BotaoLista item={serie} />
              </div>
            </div>
            <ListaDeEpisodios item={serie} resumida />
          </section>
        )
      })}
    </div>
  )
}
