import { useEffect } from 'react'

export function useTituloDaPagina(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Poltrona` : 'Poltrona'
  }, [titulo])
}
