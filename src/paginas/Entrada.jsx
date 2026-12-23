import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Assento, Marca } from '../componentes/Assento'
import { Cartaz } from '../componentes/Cartaz'
import { Fileira } from '../componentes/Fileira'
import { Icone } from '../componentes/Icone'
import { Rodape } from '../componentes/Rodape'
import { usePerfil } from '../contexto/perfis'
import { catalogo } from '../dados/catalogo'
import { useTituloDaPagina } from '../utils/useTituloDaPagina'
import { cena } from '../utils/cena'

const SESSAO = [
  { cena: 'viagem-a-lua-2', cor: '#b5613a' },
  { cena: 'spring', cor: '#2f5f95' },
  { cena: 'caligari', cor: '#7d4340' },
  { cena: 'big-buck-bunny', cor: '#9a86b8' },
  { cena: 'o-mundo-perdido', cor: '#1f6c9b' },
]
const FILAS = [
  { letra: 'A', lugares: 25 },
  { letra: 'B', lugares: 19 },
  { letra: 'C', lugares: 13 },
]
const TROCA = 5000

const porAno = [...catalogo].sort((a, b) => a.ano - b.ano)

export function Entrada() {
  const { perfil } = usePerfil()
  const navegar = useNavigate()
  const [quadro, setQuadro] = useState(0)
  useTituloDaPagina('Filmes completos, de graça')

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const troca = setInterval(() => setQuadro((q) => (q + 1) % SESSAO.length), TROCA)
    return () => clearInterval(troca)
  }, [])

  const atual = SESSAO[quadro]

  return (
    <div className="entrada">
      <main>
        <section className="sala" style={{ '--cor': atual.cor }}>
          <header className="sala-topo">
            <Marca />
            <Link to={perfil ? '/inicio' : '/perfis'} className="botao botao-vazado">
              {perfil ? `Voltar como ${perfil.nome}` : 'Entrar'}
            </Link>
          </header>

          <div className="sala-tela" aria-hidden="true">
            {SESSAO.map((quadroDaSessao, i) => (
              <img
                key={quadroDaSessao.cena}
                src={cena(quadroDaSessao.cena)}
                alt=""
                className={i === quadro ? 'esta-no-ar' : ''}
              />
            ))}
          </div>

          <div className="sala-texto">
            <h1>Escolha um lugar</h1>
            <p>
              {catalogo.length} títulos completos, de 1902 a 2026. É de graça, não tem cadastro e
              nada aqui vai sair do catálogo por contrato.
            </p>
            <Link to={perfil ? '/inicio' : '/perfis'} className="botao botao-cheio botao-grande">
              <Icone nome="tocar" tamanho={20} />
              Começar a assistir
            </Link>
          </div>

          <div className="plateia" aria-hidden="true">
            {FILAS.map(({ letra, lugares }) => (
              <div key={letra} className={`fila fila-${letra.toLowerCase()}`}>
                {Array.from({ length: lugares }, (_, i) => {
                  const lugar = `${letra}${i + 1}`
                  return (
                    <button
                      key={lugar}
                      type="button"
                      tabIndex={-1}
                      className="lugar"
                      onClick={() => navegar('/perfis', { state: { lugar } })}
                    >
                      <Assento />
                      <span>{lugar}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </section>

        <div className="entrada-corpo">
          <Fileira titulo="124 anos de cinema em ordem" nota="Do mais antigo ao mais novo">
            {porAno.map((item) => (
              <li key={item.id}>
                <Cartaz item={item} />
              </li>
            ))}
          </Fileira>

          <section className="explica">
            <div>
              <h2>De onde vêm os filmes</h2>
              <p>
                Os clássicos já estão em domínio público no Brasil. As animações foram lançadas com
                licença aberta por quem fez. Cada página mostra a licença e o link do arquivo
                original.
              </p>
            </div>
            <div>
              <h2>Para depois do almoço</h2>
              <p>
                Tem curta de três minutos e longa de quase duas horas. Se parar no meio, o filme
                espera no ponto em que você deixou.
              </p>
            </div>
            <div>
              <h2>No celular também</h2>
              <p>
                Dá para instalar como aplicativo, criar um perfil para cada pessoa da casa e um
                infantil que só mostra o que é livre.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Rodape />
    </div>
  )
}
