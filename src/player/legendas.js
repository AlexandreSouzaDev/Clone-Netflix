const TEMPO = /(?:(\d+):)?(\d{2}):(\d{2})[.,](\d{3})/

function emSegundos(texto) {
  const partes = TEMPO.exec(texto)
  if (!partes) return NaN
  const [, h = 0, m, s, ms] = partes
  return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000
}

// Lê um arquivo WebVTT e devolve as falas em ordem.
export function lerVtt(vtt) {
  return vtt
    .replace(/\r/g, '')
    .split(/\n{2,}/)
    .map((bloco) => {
      const linhas = bloco.split('\n')
      const posicao = linhas.findIndex((linha) => linha.includes('-->'))
      if (posicao < 0) return null
      const [inicio, fim] = linhas[posicao].split('-->').map(emSegundos)
      const texto = linhas
        .slice(posicao + 1)
        .join('\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;/g, ' ')
        .trim()
      return texto && inicio < fim ? { inicio, fim, texto } : null
    })
    .filter(Boolean)
    .sort((a, b) => a.inicio - b.inicio)
}

export function falaEm(falas, segundo) {
  return falas.find((fala) => segundo >= fala.inicio && segundo < fala.fim)?.texto ?? ''
}
