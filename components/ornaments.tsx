import type { EventIcon } from '@/lib/invite'
import { invite } from '@/lib/invite'

const art = '/art'

/** ॥ श्री गणेशाय नमः ॥ — the invocation at the top of every page. */
export function Invocation({ className = '' }: { className?: string }) {
  return (
    <p className={`t-invocation ${className}`}>
      <span aria-hidden>॥ </span>
      {invite.invocation}
      <span aria-hidden> ॥</span>
    </p>
  )
}

/** The white line-drawn Ganesha with Om, traced from the card. */
export function Ganesha({ className = '' }: { className?: string }) {
  return <img className={className} src={`${art}/ganesha.svg`} width={57} height={73} alt="श्री गणेश" />
}

/** The gold scrolled rule that separates each part of the card. */
export function Divider({ className = '' }: { className?: string }) {
  return <img className={`divider ${className}`} src={`${art}/divider.svg`} width={80} height={10} alt="" aria-hidden />
}

/** The cream date banner with notched ends and gold dots. */
export function Ribbon({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`ribbon ${className}`}>
      <img src={`${art}/ribbon-left.svg`} width={26} height={22} alt="" aria-hidden />
      <span>{children}</span>
      <img src={`${art}/ribbon-right.svg`} width={26} height={22} alt="" aria-hidden />
    </p>
  )
}

export function Sparkle({ className = '' }: { className?: string }) {
  return <img className={`sparkle ${className}`} src={`${art}/sparkle.svg`} width={52} height={52} alt="" aria-hidden />
}

const iconSize: Record<EventIcon, [number, number]> = {
  rings: [38, 26],
  dandiya: [38, 33],
  dhol: [34, 32],
  couple: [44, 38],
  mandap: [42, 36],
  cloche: [43, 33],
}

export function EventGlyph({ icon, className = '' }: { icon: EventIcon; className?: string }) {
  const [w, h] = iconSize[icon]
  return <img className={`event-icon ${className}`} src={`${art}/icon-${icon}.svg`} width={w} height={h} alt="" aria-hidden />
}
