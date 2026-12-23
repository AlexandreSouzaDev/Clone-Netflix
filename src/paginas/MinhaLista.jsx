import { Link } from 'react-router-dom'
import { Mural } from '../componentes/Mural'
import { usePerfil } from '../contexto/perfis'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

export function MinhaLista() {
  const { perfil, itens } = usePerfil()
  useTituloDaPagina('Minha lista')
  const lista = perfil.lista.map((id) => itens.find((item) => item.id === id)).filter(Boolean)

  return (
    <div className="pagina">
      <h1>Minha lista</h1>
      {lista.length ? (
        <Mural itens={lista} />
      ) : (
        <div className="vazio">
          <p>Sua lista está vazia. Toque no + de qualquer cartaz para guardar o filme aqui.</p>
          <Link to="/filmes" className="botao botao-cheio">
            Ver os filmes
          </Link>
        </div>
      )}
    </div>
  )
}
