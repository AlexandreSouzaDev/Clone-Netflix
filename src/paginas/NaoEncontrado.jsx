import { Link } from 'react-router-dom'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

export function NaoEncontrado() {
  useTituloDaPagina('Não encontrado')
  return (
    <div className="pagina vazio">
      <h1>Esse lugar não existe</h1>
      <p>O endereço mudou ou o título não está disponível para este perfil.</p>
      <Link to="/inicio" className="botao botao-cheio">
        Ir para o início
      </Link>
    </div>
  )
}
