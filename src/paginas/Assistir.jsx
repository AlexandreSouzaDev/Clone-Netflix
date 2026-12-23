import { Navigate, useParams } from 'react-router-dom'
import { usePerfil } from '../contexto/perfis'
import { Player } from '../player/Player'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'
import { NaoEncontrado } from './NaoEncontrado'

export default function Assistir() {
  const { id, numero } = useParams()
  const { itens } = usePerfil()
  const item = itens.find((i) => i.id === id)
  const episodio = item?.tipo === 'serie' ? Number(numero ?? 1) - 1 : null
  useTituloDaPagina(item ? `Assistindo ${item.titulo}` : 'Não encontrado')

  if (!item) return <NaoEncontrado />
  if (episodio != null && !item.episodios[episodio])
    return <Navigate to={`/titulo/${id}`} replace />

  return <Player key={`${id}-${episodio}`} item={item} episodio={episodio} />
}
