import { chaveDe, episodioAtual, pontoDeRetomada } from './progresso'
import { relogio } from './formato'

// Para onde o botão "Assistir" leva e o que ele diz.
export function linkParaAssistir(item, progresso = {}) {
  if (item.tipo === 'serie') {
    const episodio = episodioAtual(item, progresso)
    const comecou = item.episodios.some((_, i) => progresso[chaveDe(item.id, i)])
    return {
      destino: `/assistir/${item.id}/${episodio + 1}`,
      rotulo: comecou ? `Continuar no ep. ${episodio + 1}` : 'Assistir ao ep. 1',
    }
  }
  const ponto = pontoDeRetomada(progresso[item.id])
  return {
    destino: `/assistir/${item.id}`,
    rotulo: ponto ? `Continuar em ${relogio(ponto)}` : 'Assistir',
  }
}
