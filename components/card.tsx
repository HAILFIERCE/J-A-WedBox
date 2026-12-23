import type { CSSProperties, ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** What grows along the bottom: lotus corners (page one) or the full flower bed (page two). */
  flowers?: 'corners' | 'bed'
  /** Page two hangs its right-hand leaf a little higher. */
  leafRightHigh?: boolean
  /** Space kept clear at the bottom for the flowers, in cqw of the frame. */
  padBottom?: number
  className?: string
  innerClassName?: string
  id?: string
  labelledBy?: string
}

const art = '/art'

/**
 * One page of the printed card: the blue lattice border, the carved stone
 * frame with its jaali arch, the hanging bells, banana leaves and lotus
 * flowers, all placed where the card has them. The words go in `children`
 * and the plain stretch of the pillars grows to fit them.
 */
export function Card({
  children,
  flowers = 'corners',
  leafRightHigh = false,
  padBottom,
  className = '',
  innerClassName = '',
  id,
  labelledBy,
}: Props) {
  const style = padBottom === undefined ? undefined : ({ '--pad-bottom': `${padBottom}cqw` } as CSSProperties)

  return (
    <section id={id} aria-labelledby={labelledBy} className={`card-wrap ${className}`}>
      <div className="card">
        <span className="card-edge card-edge-t" aria-hidden />
        <span className="card-edge card-edge-b" aria-hidden />
        <span className="card-edge card-edge-l" aria-hidden />
        <span className="card-edge card-edge-r" aria-hidden />
        <span className="card-corner card-corner-tl" aria-hidden />
        <span className="card-corner card-corner-tr" aria-hidden />
        <span className="card-corner card-corner-bl" aria-hidden />
        <span className="card-corner card-corner-br" aria-hidden />

        <div className={`card-inner ${innerClassName}`}>
          <div className="card-panel" aria-hidden />
          <img className="card-frame-top" src={`${art}/frame-top.webp`} width={1377} height={922} alt="" />
          <div className="card-frame-mid" aria-hidden />
          <img className="card-frame-bottom" src={`${art}/frame-bottom.webp`} width={1377} height={512} alt="" />

          <img className="card-art art-bell art-bell-1" src={`${art}/bell-1.webp`} width={217} height={336} alt="" />
          <img className="card-art art-bell art-bell-2" src={`${art}/bell-2.webp`} width={218} height={334} alt="" />

          <img className="card-art art-leaf art-leaf-left" src={`${art}/leaf-left.webp`} width={189} height={586} alt="" />
          {leafRightHigh ? (
            <img className="card-art art-leaf art-leaf-right-2" src={`${art}/leaf-right-2.webp`} width={152} height={467} alt="" />
          ) : (
            <img className="card-art art-leaf art-leaf-right" src={`${art}/leaf-right.webp`} width={152} height={468} alt="" />
          )}

          {flowers === 'corners' ? (
            <img className="card-art art-flowers art-flowers-corners" src={`${art}/flowers-corners.webp`} width={1172} height={308} alt="" />
          ) : (
            <img className="card-art art-flowers art-flowers-bed" src={`${art}/flowers-bed.webp`} width={1172} height={512} alt="" />
          )}
          <img className="card-art art-lotus art-lotus-left" src={`${art}/lotus-left.webp`} width={194} height={358} alt="" />
          <img className="card-art art-lotus art-lotus-right" src={`${art}/lotus-right.webp`} width={192} height={358} alt="" />

          <div className="card-content" style={style}>
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
