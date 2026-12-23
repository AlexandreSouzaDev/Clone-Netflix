import { useMemo } from 'react'
import { Cartaz, CartazContinuar } from '../componentes/Cartaz'
import { Destaque } from '../componentes/Destaque'
import { Fileira } from '../componentes/Fileira'
import { usePerfil } from '../contexto/perfis'
import { destaques, fileiras, parecidosCom } from '../dados/fileiras'
import { continuarAssistindo, porcentagem } from '../utils/progresso'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

const MINIMO = 3

export function Inicio() {
  const { perfil, itens, esquecerProgresso } = usePerfil()
  useTituloDaPagina('Início')

  const emDestaque = useMemo(() => {
    const escolhidos = destaques.map((id) => itens.find((item) => item.id === id)).filter(Boolean)
    return escolhidos.length >= MINIMO ? escolhidos : itens.slice(0, 6)
  }, [itens])

  const continuar = continuarAssistindo(itens, perfil.progresso)
  const minhaLista = perfil.lista.map((id) => itens.find((item) => item.id === id)).filter(Boolean)
  const series = itens.filter((item) => item.tipo === 'serie')
  const gostou = itens.find((item) => item.id === perfil.curtidos[0])
  const sugestoes = gostou ? parecidosCom(gostou, itens, 10) : []

  return (
    <>
      <Destaque itens={emDestaque} />
      <div className="fileiras">
        {continuar.length > 0 && (
          <Fileira titulo="Continuar assistindo">
            {continuar.map(({ item, episodio, registro }) => (
              <li key={item.id}>
                <CartazContinuar
                  item={item}
                  episodio={episodio}
                  registro={registro}
                  percentual={porcentagem(registro)}
                  aoRemover={() => esquecerProgresso(item.id)}
                />
              </li>
            ))}
          </Fileira>
        )}
        <ListaDeCartazes titulo="Minha lista" itens={minhaLista} minimo={1} />
        <ListaDeCartazes titulo={`Porque você gostou de ${gostou?.titulo}`} itens={sugestoes} />
        {fileiras.slice(0, 2).map((f) => (
          <ListaDeCartazes
            key={f.id}
            titulo={f.titulo}
            nota={f.nota}
            itens={itens.filter(f.filtro)}
          />
        ))}
        <ListaDeCartazes titulo="Séries para maratonar" itens={series} minimo={1} />
        {fileiras.slice(2).map((f) => (
          <ListaDeCartazes
            key={f.id}
            titulo={f.titulo}
            nota={f.nota}
            itens={itens.filter(f.filtro)}
          />
        ))}
      </div>
    </>
  )
}

function ListaDeCartazes({ titulo, nota, itens, minimo = MINIMO }) {
  if (itens.length < minimo) return null
  return (
    <Fileira titulo={titulo} nota={nota}>
      {itens.map((item) => (
        <li key={item.id}>
          <Cartaz item={item} />
        </li>
      ))}
    </Fileira>
  )
}
