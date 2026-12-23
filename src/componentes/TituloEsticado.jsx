import { useEffect, useState } from 'react'

// A fonte Anybody varia de 50% a 150% de largura. Aqui a gente descobre qual corpo e
// qual largura fazem o título preencher o espaço, e guarda o resultado em proporção,
// então a medição acontece uma vez só e vale para qualquer tamanho de tela.

const REGUA = 1000
const ENTRELINHA = 0.88
const FONTE = '800 40px "Anybody Variable"'
const medidas = new Map()
let regua

function medir(texto, corpoMaximo, linhasMaximas) {
  const chave = `${texto}|${corpoMaximo}|${linhasMaximas}`
  if (medidas.has(chave)) return medidas.get(chave)

  if (!regua) {
    regua = document.createElement('div')
    regua.className = 'regua-de-titulo'
    regua.setAttribute('aria-hidden', 'true')
    document.body.append(regua)
  }
  regua.textContent = texto

  const cabe = (corpo, largura) => {
    regua.style.fontSize = `${corpo}px`
    regua.style.fontStretch = `${largura}%`
    const linhas = Math.round(regua.offsetHeight / (corpo * ENTRELINHA))
    return regua.scrollWidth <= REGUA && linhas <= linhasMaximas
  }

  let corpo = corpoMaximo * REGUA
  while (corpo > 40 && !cabe(corpo, 55)) corpo *= 0.94

  let menor = 50
  let maior = 150
  while (maior - menor > 1) {
    const meio = (menor + maior) / 2
    if (cabe(corpo, meio)) menor = meio
    else maior = meio
  }

  const medida = { corpo: corpo / REGUA, largura: Math.floor(menor) }
  medidas.set(chave, medida)
  return medida
}

function useFontePronta() {
  const [pronta, setPronta] = useState(() => document.fonts?.check(FONTE) ?? true)
  useEffect(() => {
    if (pronta) return
    let vivo = true
    document.fonts.load(FONTE).finally(() => vivo && setPronta(true))
    return () => {
      vivo = false
    }
  }, [pronta])
  return pronta
}

export function TituloEsticado({
  texto,
  como: Tag = 'span',
  corpoMaximo = 0.2,
  linhas = 1,
  className = '',
}) {
  const pronta = useFontePronta()
  const medida = pronta ? medir(texto, corpoMaximo, linhas) : null

  return (
    <Tag className={`titulo-esticado ${className}`}>
      <span
        style={
          medida
            ? { '--corpo': medida.corpo, fontStretch: `${medida.largura}%` }
            : { visibility: 'hidden' }
        }
      >
        {texto}
      </span>
    </Tag>
  )
}
