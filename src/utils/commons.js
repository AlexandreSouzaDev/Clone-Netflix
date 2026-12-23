const SERVIDOR = 'https://upload.wikimedia.org/wikipedia/commons'
const API = 'https://commons.wikimedia.org/w/api.php'

function nomeNaUrl(arquivo) {
  return encodeURIComponent(arquivo.replaceAll(' ', '_')).replace(
    /[!'()*]/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
  )
}

// Qualidades em ordem da melhor para a mais leve.
export function qualidadesDe({ arquivo, pasta, hd }) {
  const nome = nomeNaUrl(arquivo)
  const versao = (chave) => `${SERVIDOR}/transcoded/${pasta}/${nome}/${nome}.${chave}`

  return [
    hd && { id: 'alta', rotulo: 'Alta (1080p)', url: versao('1080p.vp9.webm') },
    { id: 'media', rotulo: 'Média (480p)', url: versao('480p.vp9.webm') },
    { id: 'leve', rotulo: 'Econômica (240p)', url: versao('240p.vp9.webm') },
  ].filter(Boolean)
}

// Usada só quando o navegador não abre nenhuma das versões em WebM.
export function versaoReserva({ arquivo, pasta }) {
  const nome = nomeNaUrl(arquivo)
  return `${SERVIDOR}/transcoded/${pasta}/${nome}/${nome}.360p.mpeg4.mov`
}

export function paginaNoCommons({ arquivo }) {
  return `https://commons.wikimedia.org/wiki/File:${nomeNaUrl(arquivo)}`
}

export function urlDaLegenda({ arquivo }, idioma) {
  const parametros = new URLSearchParams({
    action: 'timedtext',
    title: `File:${arquivo}`,
    lang: idioma,
    trackformat: 'vtt',
    origin: '*',
  })
  return `${API}?${parametros}`
}
