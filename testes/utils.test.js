import { describe, expect, it } from 'vitest'
import { catalogo } from '../src/dados/catalogo'
import { fileiras, parecidosCom } from '../src/dados/fileiras'
import { falaEm, lerVtt } from '../src/player/legendas'
import { linkParaAssistir } from '../src/utils/assistir'
import { buscar } from '../src/utils/busca'
import { paginaNoCommons, qualidadesDe, urlDaLegenda } from '../src/utils/commons'
import { duracaoPorExtenso, relogio } from '../src/utils/formato'
import { continuarAssistindo, episodioAtual, pontoDeRetomada } from '../src/utils/progresso'

const filme = catalogo.find((item) => item.id === 'nosferatu')
const serie = catalogo.find((item) => item.id === 'caminandes')

describe('formato', () => {
  it('escreve o relógio do player', () => {
    expect(relogio(65)).toBe('1:05')
    expect(relogio(3725)).toBe('1:02:05')
    expect(relogio(NaN)).toBe('0:00')
  })

  it('escreve a duração por extenso', () => {
    expect(duracaoPorExtenso(89)).toBe('1 min')
    expect(duracaoPorExtenso(5518)).toBe('1h 32min')
    expect(duracaoPorExtenso(3601)).toBe('1h')
  })
})

describe('endereços do Commons', () => {
  it('codifica parênteses, vírgula e exclamação como o servidor espera', () => {
    const [alta] = qualidadesDe({
      arquivo: 'WING IT! - Movie (a, b).webm',
      pasta: '3/38',
      hd: true,
    })
    expect(alta.url).toBe(
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/3/38/WING_IT%21_-_Movie_%28a%2C_b%29.webm/WING_IT%21_-_Movie_%28a%2C_b%29.webm.1080p.vp9.webm',
    )
  })

  it('só oferece 1080p quando existe', () => {
    expect(qualidadesDe({ ...filme.video, hd: false }).map((q) => q.id)).toEqual(['media', 'leve'])
  })

  it('monta a página do arquivo e a legenda', () => {
    expect(paginaNoCommons(filme.video)).toContain('/File:Nosferatu_%281922%29.webm')
    expect(urlDaLegenda(filme.video, 'pt-br')).toContain('lang=pt-br')
  })
})

describe('progresso', () => {
  it('volta do zero quem mal começou ou já terminou', () => {
    expect(pontoDeRetomada({ t: 8, d: 600 })).toBe(0)
    expect(pontoDeRetomada({ t: 590, d: 600 })).toBe(0)
    expect(pontoDeRetomada({ t: 300, d: 600 })).toBe(300)
    expect(pontoDeRetomada(undefined)).toBe(0)
  })

  it('passa para o próximo episódio quando o atual acaba', () => {
    expect(episodioAtual(serie, {})).toBe(0)
    expect(episodioAtual(serie, { 'caminandes:0': { t: 89, d: 89, quando: 1 } })).toBe(1)
    expect(episodioAtual(serie, { 'caminandes:1': { t: 60, d: 146, quando: 1 } })).toBe(1)
  })

  it('lista o que está pela metade, do mais recente ao mais antigo', () => {
    const progresso = {
      nosferatu: { t: 900, d: 5518, quando: 1 },
      limite: { t: 7000, d: 7028, quando: 5 },
      'caminandes:0': { t: 89, d: 89, quando: 3 },
    }
    expect(continuarAssistindo(catalogo, progresso).map(({ item }) => item.id)).toEqual([
      'caminandes',
      'nosferatu',
    ])
  })

  it('diz no botão de onde vai continuar', () => {
    expect(linkParaAssistir(filme, {}).rotulo).toBe('Assistir')
    expect(linkParaAssistir(filme, { nosferatu: { t: 750, d: 5518 } }).rotulo).toBe(
      'Continuar em 12:30',
    )
    expect(linkParaAssistir(serie, {}).destino).toBe('/assistir/caminandes/1')
  })
})

describe('busca', () => {
  const ids = (termo) => buscar(catalogo, termo).map((item) => item.id)

  it('ignora acento e maiúscula', () => {
    expect(ids('SAO PAULO')[0]).toBe('sao-paulo-sinfonia-da-metropole')
  })

  it('acha por pessoa, por ano e por título de episódio', () => {
    expect(ids('ida lupino')).toEqual(['o-mundo-odeia-me'])
    expect(ids('1902')).toEqual(['viagem-a-lua'])
    expect(ids('the boat')).toContain('buster-keaton-curtas')
  })

  it('não devolve nada para busca vazia', () => {
    expect(ids('   ')).toEqual([])
  })
})

describe('legendas', () => {
  const vtt =
    'WEBVTT\n\n1\n00:00:01.000 --> 00:00:03.500\nOi, <i>Ellen</i>\n\n2\n01:00:00.000 --> 01:00:02.000\nTom &amp; Ana\r\n'

  it('lê os tempos e limpa as marcações', () => {
    expect(lerVtt(vtt)).toEqual([
      { inicio: 1, fim: 3.5, texto: 'Oi, Ellen' },
      { inicio: 3600, fim: 3602, texto: 'Tom & Ana' },
    ])
  })

  it('mostra a fala certa em cada segundo', () => {
    const falas = lerVtt(vtt)
    expect(falaEm(falas, 2)).toBe('Oi, Ellen')
    expect(falaEm(falas, 10)).toBe('')
  })
})

describe('catálogo', () => {
  it('não repete identificador', () => {
    expect(new Set(catalogo.map((item) => item.id)).size).toBe(catalogo.length)
  })

  it('dá crédito a tudo que usa Creative Commons', () => {
    const semCredito = catalogo.filter((item) => item.licenca.startsWith('CC') && !item.credito)
    expect(semCredito).toEqual([])
  })

  it('só marca como domínio público o que saiu até 1955', () => {
    const recentes = catalogo.filter(
      (item) => item.licenca === 'Domínio público' && item.ano > 1955,
    )
    expect(recentes).toEqual([])
  })

  it('tem títulos em todas as fileiras e nunca sugere o próprio filme', () => {
    fileiras.forEach((fileira) => expect(catalogo.filter(fileira.filtro).length).toBeGreaterThan(2))
    expect(parecidosCom(filme)).not.toContain(filme)
  })
})
