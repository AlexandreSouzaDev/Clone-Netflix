import { Cartaz } from './Cartaz'

// Grade justificada: todos com a mesma altura, cada um com a largura do próprio filme.
export function Mural({ itens }) {
  return (
    <ul className="mural">
      {itens.map((item) => (
        <li key={item.id} style={{ '--proporcao': item.proporcao }}>
          <Cartaz item={item} />
        </li>
      ))}
    </ul>
  )
}
