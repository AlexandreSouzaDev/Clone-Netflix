import { semAcento } from './formato'

function textoDoItem(item) {
  return semAcento(
    [
      item.titulo,
      item.original,
      item.ano,
      item.pais,
      ...item.generos,
      ...item.direcao,
      ...item.elenco,
      item.sinopse,
      ...(item.episodios ?? []).flatMap((ep) => [ep.titulo, ep.original, ep.sinopse]),
    ].join(' '),
  )
}

// Todas as palavras digitadas precisam aparecer. Título pesa mais, depois pessoas e gênero.
export function buscar(itens, termo) {
  const palavras = semAcento(termo).split(/\s+/).filter(Boolean)
  if (!palavras.length) return []

  return itens
    .map((item) => ({ item, texto: textoDoItem(item) }))
    .filter(({ texto }) => palavras.every((p) => texto.includes(p)))
    .map(({ item }) => {
      const titulo = semAcento(`${item.titulo} ${item.original}`)
      const pessoas = semAcento(
        [...item.direcao, ...item.elenco, ...item.generos, item.pais].join(' '),
      )
      const [primeira] = palavras
      const peso =
        (titulo.startsWith(primeira) ? 4 : 0) +
        (titulo.includes(primeira) ? 2 : 0) +
        (pessoas.includes(primeira) ? 1 : 0)
      return { item, peso }
    })
    .sort((a, b) => b.peso - a.peso)
    .map(({ item }) => item)
}
