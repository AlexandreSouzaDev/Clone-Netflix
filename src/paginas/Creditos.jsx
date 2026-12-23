import { catalogo } from '../dados/catalogo'
import { paginaNoCommons } from '../utils/commons'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'

const LINKS = {
  'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/deed.pt-br',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.pt-br',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/deed.pt-br',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.pt-br',
}

const linhas = catalogo.flatMap((item) =>
  item.tipo === 'serie'
    ? item.episodios.map((ep) => ({
        ...item,
        ...ep,
        chave: item.id + ep.original,
        titulo: `${item.titulo}: ${ep.titulo}`,
        licenca: ep.licenca ?? item.licenca,
      }))
    : [{ ...item, chave: item.id }],
)

export function Creditos() {
  useTituloDaPagina('Créditos e licenças')
  return (
    <div className="pagina">
      <h1>Créditos e licenças</h1>
      <div className="texto">
        <p>
          Os filmes até 1955 estão em domínio público no Brasil: a lei 9.610/98 protege obras
          audiovisuais por 70 anos, contados do ano seguinte à divulgação. As animações usam
          licenças Creative Commons, que pedem crédito a quem fez. As cenas dos cartazes foram
          tiradas dos próprios filmes, com recorte e título por cima.
        </p>
        <p>
          Vídeos e legendas são carregados direto do Wikimedia Commons. As legendas são feitas por
          voluntários e seguem a licença CC BY-SA 4.0.
        </p>
      </div>
      <div className="tabela">
        <table>
          <thead>
            <tr>
              <th scope="col">Título</th>
              <th scope="col">Ano</th>
              <th scope="col">Autoria</th>
              <th scope="col">Licença</th>
              <th scope="col">Arquivo</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((linha) => (
              <tr key={linha.chave}>
                <th scope="row">{linha.titulo}</th>
                <td>{linha.ano}</td>
                <td>{linha.credito ?? linha.direcao.join(', ')}</td>
                <td>
                  {LINKS[linha.licenca] ? (
                    <a href={LINKS[linha.licenca]}>{linha.licenca}</a>
                  ) : (
                    linha.licenca
                  )}
                </td>
                <td>
                  <a
                    href={paginaNoCommons(linha.video)}
                    aria-label={`${linha.titulo} no Wikimedia Commons`}
                  >
                    Commons
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
