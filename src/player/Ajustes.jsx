const VELOCIDADES = [0.75, 1, 1.25, 1.5, 2]
const IDIOMAS = { 'pt-br': 'Português', pt: 'Português', en: 'Inglês' }

export function Ajustes({
  qualidades,
  qualidade,
  aoMudarQualidade,
  velocidade,
  aoMudarVelocidade,
  legendas,
  legenda,
  aoMudarLegenda,
  luz,
  aoMudarLuz,
}) {
  return (
    <div className="painel" id="painel-de-ajustes">
      {legendas.length > 0 && (
        <Grupo
          nome="Legenda"
          valor={legenda ?? ''}
          opcoes={[
            { valor: '', rotulo: 'Desligada' },
            ...legendas.map((l) => ({ valor: l, rotulo: IDIOMAS[l] })),
          ]}
          aoMudar={(v) => aoMudarLegenda(v || null)}
        />
      )}
      <Grupo
        nome="Qualidade"
        valor={qualidade}
        opcoes={qualidades.map((q) => ({ valor: q.id, rotulo: q.rotulo }))}
        aoMudar={aoMudarQualidade}
      />
      <Grupo
        nome="Velocidade"
        valor={String(velocidade)}
        opcoes={VELOCIDADES.map((v) => ({
          valor: String(v),
          rotulo: v === 1 ? 'Normal' : `${String(v).replace('.', ',')}x`,
        }))}
        aoMudar={(v) => aoMudarVelocidade(Number(v))}
      />
      <label className="marcar">
        <input type="checkbox" checked={luz} onChange={(e) => aoMudarLuz(e.target.checked)} />
        <span>
          Luz ambiente
          <small>As cores do filme acendem em volta da tela.</small>
        </span>
      </label>
    </div>
  )
}

function Grupo({ nome, valor, opcoes, aoMudar }) {
  return (
    <fieldset>
      <legend>{nome}</legend>
      {opcoes.map((opcao) => (
        <label key={opcao.valor}>
          <input
            type="radio"
            name={`ajuste-${nome}`}
            checked={valor === opcao.valor}
            onChange={() => aoMudar(opcao.valor)}
          />
          <span>{opcao.rotulo}</span>
        </label>
      ))}
    </fieldset>
  )
}
