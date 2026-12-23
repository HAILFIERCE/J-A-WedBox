'use client'

import { useCallback, useEffect, useRef, useState, type Ref } from 'react'
import { Card } from '@/components/card'
import { Divider, Ganesha, Invocation, Ribbon } from '@/components/ornaments'
import { invite } from '@/lib/invite'

/** What both doors show: the cover of the invitation. */
function Cover({ onOpen, interactive, buttonRef }: { onOpen: () => void; interactive: boolean; buttonRef?: Ref<HTMLButtonElement> }) {
  const { gate } = invite

  return (
    <Card className="gate-card" innerClassName="gate-card-inner" padBottom={16}>
      <Invocation className="max-w-[34cqw]" />
      <Ganesha className="gate-ganesha mt-[2.6cqw] w-[16cqw] max-w-[6rem]" />

      <div className="flex w-full flex-1 flex-col items-center justify-center pt-[4cqw]">
        <p className="t-heading">{gate.eyebrow}</p>
        <Divider className="mt-[2cqw]" />
        <p className="t-name mt-[4cqw] text-[clamp(3.4rem,14cqw,5.2rem)]!">{gate.groom}</p>
        <p className="t-honorific text-gold">{gate.joiner}</p>
        <p className="t-name text-[clamp(3.4rem,14cqw,5.2rem)]!">{gate.bride}</p>
        <Ribbon className="mt-[4.5cqw]">{gate.date}</Ribbon>

        {interactive ? (
          <button
            ref={buttonRef}
            type="button"
            onClick={onOpen}
            className="gate-open-btn mt-[7cqw] min-h-11 rounded-full border-2 border-gold bg-cream px-[1.6em] pt-[0.55em] pb-[0.4em] font-heading text-[clamp(1.05rem,4cqw,1.3rem)] font-bold text-royal transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {gate.open}
          </button>
        ) : (
          <span
            aria-hidden
            className="gate-open-mirror mt-[7cqw] min-h-11 rounded-full border-2 border-gold bg-cream px-[1.6em] pt-[0.55em] pb-[0.4em] font-heading text-[clamp(1.05rem,4cqw,1.3rem)] font-bold text-royal"
          >
            {gate.open}
          </span>
        )}
      </div>
    </Card>
  )
}

/**
 * The invitation opens like a pair of carved doors: the cover is drawn on
 * both, split down the middle, and they swing apart to show the card.
 */
export function Gate() {
  const [state, setState] = useState<'closed' | 'opening' | 'gone'>('closed')
  const opened = useRef(false)
  const button = useRef<HTMLButtonElement>(null)

  const open = useCallback(() => {
    if (opened.current) return
    opened.current = true
    setState('opening')
    const main = document.getElementById('invite')
    if (main) main.inert = false
    document.documentElement.classList.remove('gate-lock')
    window.scrollTo({ top: 0 })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => {
      setState('gone')
      main?.focus({ preventScroll: true })
    }, reduced ? 200 : 1550)
  }, [])

  // While the doors are closed the card behind them is out of reach, focus
  // starts on the open button, and Escape opens the doors as well.
  useEffect(() => {
    if (state !== 'closed') return
    const main = document.getElementById('invite')
    if (main) main.inert = true
    button.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') open()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state, open])

  if (state === 'gone') return null

  return (
    <div
      className={`gate ${state === 'opening' ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={invite.title}
      onClick={open}
    >
      <div className="gate-door gate-door-left">
        <Cover onOpen={open} interactive buttonRef={button} />
      </div>
      <div className="gate-door gate-door-right" aria-hidden>
        <Cover onOpen={open} interactive={false} />
      </div>
      <span className="gate-seam" aria-hidden />
    </div>
  )
}
