// A poltrona vista de trás. É o logotipo, o avatar dos perfis e a plateia da entrada.
export function Assento({ className = '' }) {
  return (
    <svg
      className={`assento ${className}`}
      viewBox="0 0 80 72"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="assento-encosto"
        d="M12 72V20C12 9 18 4 28 3q12-1.500 24 0c10 1 16 6 16 17v52z"
      />
      <path
        className="assento-apoio"
        d="M12 28V20C12 9 18 4 28 3q12-1.500 24 0c10 1 16 6 16 17v8q-28 6-56 0z"
      />
      <path className="assento-costura" d="M31 32v40M49 32v40" />
      <path
        className="assento-braco"
        d="M0 47q0-7 7-7h3q6 0 6 7v25H0zM64 47q0-7 6-7h3q7 0 7 7v25H64z"
      />
    </svg>
  )
}

export function Marca() {
  return (
    <span className="marca">
      <Assento />
      Poltrona
    </span>
  )
}
