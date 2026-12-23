import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Icone } from '../componentes/Icone'
import { Mural } from '../componentes/Mural'
import { usePerfil } from '../contexto/perfis'
import { buscar } from '../utils/busca'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

const IDEIAS = [
  'Chaplin',
  'Terror',
  'Brasil',
  'Dinossauro',
  '1925',
  'Ida Lupino',
  'Animação',
  'Buster Keaton',
]

export function Busca() {
  const { itens } = usePerfil()
  const [parametros, setParametros] = useSearchParams()
  const campo = useRef(null)
  const termo = parametros.get('q') ?? ''
  useTituloDaPagina('Busca')

  const procurar = (texto) => setParametros(texto ? { q: texto } : {}, { replace: true })
  const resultado = buscar(itens, termo)

  return (
    <div className="pagina">
      <h1 className="visually-hidden">Busca</h1>
      <form className="campo-de-busca" role="search" onSubmit={(e) => e.preventDefault()}>
        <Icone nome="busca" tamanho={32} />
        <input
          ref={campo}
          type="search"
          value={termo}
          autoFocus
          aria-label="Buscar por título, pessoa, gênero, país ou ano"
          placeholder="Título, pessoa ou ano"
          onChange={(e) => procurar(e.target.value)}
        />
      </form>

      {!termo.trim() && (
        <div className="generos" role="group" aria-label="Ideias de busca">
          {IDEIAS.filter((ideia) => buscar(itens, ideia).length).map((ideia) => (
            <button
              key={ideia}
              type="button"
              onClick={() => {
                procurar(ideia)
                campo.current.focus()
              }}
            >
              {ideia}
            </button>
          ))}
        </div>
      )}

      {termo.trim() && (
        <p className="contagem" role="status">
          {resultado.length
            ? `${resultado.length} ${resultado.length === 1 ? 'título' : 'títulos'} para "${termo.trim()}"`
            : `Nada com "${termo.trim()}". Tente só o sobrenome ou o gênero.`}
        </p>
      )}
      <Mural itens={termo.trim() ? resultado : itens} />
    </div>
  )
}
