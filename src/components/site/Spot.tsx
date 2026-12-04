// Picture spots (28 Nov): dashed lilac boxes that show Nyah where a picture or a sketch will go.
// Each one says what belongs there. None ships: a spot is replaced by the real picture or removed before launch.

export function Spot({ n, kind = 'Picture', what, ratio = '4 / 3', className = '' }: {
  n: number
  kind?: 'Picture' | 'Sketch'
  what: string
  ratio?: string
  className?: string
}) {
  return (
    <figure className={`lw-p-spot ${className}`} style={{ aspectRatio: ratio }}>
      <b className="lw-hand">{kind} {n}</b>
      <span>{what}</span>
    </figure>
  )
}
