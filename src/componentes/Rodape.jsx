import { Link } from 'react-router-dom'

export function Rodape() {
  return (
    <footer className="rodape">
      <p>
        A Poltrona só exibe filmes em domínio público ou com licença aberta. Os vídeos ficam no{' '}
        <a href="https://commons.wikimedia.org">Wikimedia Commons</a>.
      </p>
      <nav aria-label="Rodapé">
        <Link to="/creditos">Créditos e licenças</Link>
        <a href="https://github.com/AlexandreSouzaDev">GitHub</a>
        <a href="https://www.linkedin.com/in/alexandresouzadev07">LinkedIn</a>
      </nav>
      <p>Feito por Alexandre Souza, em Vitória.</p>
    </footer>
  )
}
