import { lazy, Suspense, useEffect } from 'react'
import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom'
import { Rodape } from './componentes/Rodape'
import { BarraInferior, Topo } from './componentes/Topo'
import { PerfilProvider } from './contexto/PerfilProvider'
import { usePerfil } from './contexto/perfis'
import { Busca } from './paginas/Busca'
import { Creditos } from './paginas/Creditos'
import { Entrada } from './paginas/Entrada'
import { Filmes } from './paginas/Filmes'
import { Inicio } from './paginas/Inicio'
import { MinhaLista } from './paginas/MinhaLista'
import { NaoEncontrado } from './paginas/NaoEncontrado'
import { Perfis } from './paginas/Perfis'
import { Series } from './paginas/Series'
import { Titulo } from './paginas/Titulo'

const Assistir = lazy(() => import('./paginas/Assistir'))

// Sem perfil escolhido, a pessoa passa pela escolha e volta para onde ia.
function PrecisaDePerfil() {
  const { perfil } = usePerfil()
  const { pathname, search } = useLocation()
  if (!perfil) return <Navigate to="/perfis" replace state={{ de: pathname + search }} />
  return <Outlet />
}

function Moldura() {
  return (
    <>
      <a className="pular-para-conteudo" href="#conteudo" onClick={focarConteudo}>
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Rodape />
      <BarraInferior />
    </>
  )
}

function focarConteudo(evento) {
  evento.preventDefault()
  document.getElementById('conteudo').focus()
}

function VoltarAoTopo() {
  const { pathname } = useLocation()
  const tipo = useNavigationType()
  useEffect(() => {
    if (tipo !== 'POP') scrollTo(0, 0)
  }, [pathname, tipo])
  return null
}

export default function App() {
  return (
    <PerfilProvider>
      <HashRouter>
        <VoltarAoTopo />
        <Suspense fallback={<div className="carregando" />}>
          <Routes>
            <Route path="/" element={<Entrada />} />
            <Route path="/perfis" element={<Perfis />} />
            <Route element={<PrecisaDePerfil />}>
              <Route path="/assistir/:id/:numero?" element={<Assistir />} />
              <Route element={<Moldura />}>
                <Route path="/inicio" element={<Inicio />} />
                <Route path="/filmes" element={<Filmes />} />
                <Route path="/series" element={<Series />} />
                <Route path="/minha-lista" element={<MinhaLista />} />
                <Route path="/busca" element={<Busca />} />
                <Route path="/titulo/:id" element={<Titulo />} />
                <Route path="/creditos" element={<Creditos />} />
                <Route path="*" element={<NaoEncontrado />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </PerfilProvider>
  )
}
