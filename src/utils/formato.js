export function relogio(segundos) {
  if (!Number.isFinite(segundos) || segundos < 0) return '0:00'
  const total = Math.floor(segundos)
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

export function duracaoPorExtenso(segundos) {
  const minutos = Math.max(1, Math.round(segundos / 60))
  if (minutos < 60) return `${minutos} min`
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return m ? `${h}h ${m}min` : `${h}h`
}

export function duracaoDoItem(item) {
  if (item.tipo === 'serie') return `${item.episodios.length} episódios`
  return duracaoPorExtenso(item.duracao)
}

export function anosDoItem(item) {
  return item.anoFim && item.anoFim !== item.ano ? `${item.ano} a ${item.anoFim}` : `${item.ano}`
}

export function semAcento(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}
