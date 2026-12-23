const DESENHOS = {
  tocar: (
    <path
      d="M7 4.5v15a.8.8 0 0 0 1.2.7l12.3-7.5a.8.8 0 0 0 0-1.4L8.2 3.8A.8.8 0 0 0 7 4.5Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  pausar: <path d="M7 4h3.5v16H7zM13.500 4H17v16h-3.500z" fill="currentColor" stroke="none" />,
  mais: <path d="M12 5v14M5 12h14" />,
  certo: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  busca: <path d="M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13Zm4.700-1.800L20 20" />,
  fechar: <path d="M6 6l12 12M18 6 6 18" />,
  voltar: <path d="M19 12H5m6-6-6 6 6 6" />,
  esquerda: <path d="m14.500 5-7 7 7 7" />,
  direita: <path d="m9.500 5 7 7-7 7" />,
  casa: <path d="M4 11.500 12 5l8 6.500V20h-5.500v-5h-5v5H4z" />,
  filme: <path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9.700h4M4 14.300h4M16 9.700h4M16 14.300h4" />,
  serie: <path d="M4 8h16v11H4zM6.500 5h11" />,
  lista: <path d="M4 7h10M4 12h10M4 17h6M18 11v8M14 15h8" />,
  sorteio: (
    <path d="M4 7h3.500c5 0 4.500 10 9.500 10h3M4 17h3.500c2 0 3-1.600 3.800-3.500M20 7h-3c-1.700 0-2.700 1.100-3.500 2.700M17.500 4.500 20 7l-2.500 2.500M17.500 14.500 20 17l-2.500 2.500" />
  ),
  curtir: (
    <path d="M12 20S4 15.300 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15.300 12 20 12 20Z" />
  ),
  enviar: <path d="M12 15V4m-4 4 4-4 4 4M5 13v6h14v-6" />,
  som: (
    <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11" />
  ),
  mudo: <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5" />,
  recuar: <path d="M5 4v5h5M5.500 9A8 8 0 1 1 4 13.500" />,
  avancar: <path d="M19 4v5h-5M18.500 9A8 8 0 1 0 20 13.500" />,
  telaCheia: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  sairTelaCheia: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
  janela: <path d="M4 5h16v14H4zM12.500 12H18v5h-5.500z" />,
  legenda: (
    <path d="M3.500 5.500h17v13h-17zM7 14.500h4M13.500 14.500H17M7 11.500h2M11.500 11.500H17" />
  ),
  ajustes: (
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 9.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400ZM9 19.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400Z" />
  ),
  proximo: <path d="M5 5v14l10-7zM18.500 5v14" />,
  editar: <path d="m4 20 1-4L16 5l3 3L8 19z" />,
  baixar: <path d="M12 4v11m-4-4 4 4 4-4M5 19h14" />,
}

export function Icone({ nome, tamanho = 24 }) {
  return (
    <svg
      className="icone"
      viewBox="0 0 24 24"
      width={tamanho}
      height={tamanho}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {DESENHOS[nome]}
    </svg>
  )
}
