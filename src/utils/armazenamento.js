const PREFIXO = 'poltrona:'

export function ler(chave, padrao) {
  try {
    const salvo = localStorage.getItem(PREFIXO + chave)
    return salvo ? JSON.parse(salvo) : padrao
  } catch {
    return padrao
  }
}

export function gravar(chave, valor) {
  try {
    localStorage.setItem(PREFIXO + chave, JSON.stringify(valor))
  } catch {
    // Modo privado ou armazenamento cheio: o site segue funcionando sem salvar.
  }
}
