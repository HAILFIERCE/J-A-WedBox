'use client'

import { useSyncExternalStore } from 'react'
import { Card } from '@/components/card'
import { Divider, Sparkle } from '@/components/ornaments'
import { hindiDigits, invite } from '@/lib/invite'

const TARGET = Math.floor(new Date(invite.countdown.target).getTime() / 1000)

const subscribe = (tick: () => void) => {
  const id = window.setInterval(tick, 1000)
  return () => window.clearInterval(id)
}
const nowInSeconds = () => Math.floor(Date.now() / 1000)
const serverNow = () => null

function Timer() {
  const now = useSyncExternalStore(subscribe, nowInSeconds, serverNow)
  const left = now === null ? null : Math.max(0, TARGET - now)
  const { units, done } = invite.countdown

  if (left === 0) {
    return <p className="t-sub mt-[4cqw] text-gold">{done}</p>
  }

  const values = left === null ? null : [Math.floor(left / 86400), Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60]

  return (
    <div className="mt-[4.5cqw] grid w-[90%] grid-cols-4 gap-[2.2cqw]" role="timer" aria-live="off">
      {units.map((label, i) => (
        <div key={label} className="count-cell">
          <span className="count-value">{values === null ? '--' : hindiDigits(values[i], 2)}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

/** A third page in the card's style, counting down to the wedding ceremony. */
export function Countdown() {
  const c = invite.countdown

  return (
    <Card id="shubh-ghadi" labelledBy="countdown-heading" flowers="corners" padBottom={20} className="reveal">
      <p className="t-invocation max-w-[34cqw]">
        <span aria-hidden>॥ </span>
        {invite.gate.eyebrow}
        <span aria-hidden> ॥</span>
      </p>
      <Sparkle className="mt-[3cqw] w-[10cqw] max-w-[3.2rem]" />

      <div className="flex w-full flex-1 flex-col items-center justify-center pt-[6cqw]">
        <h2 id="countdown-heading" className="t-heading">
          {c.heading}
        </h2>
        <Divider className="mt-[2.4cqw]" />
        <Timer />
        <p className="t-small mt-[3.6cqw]">
          {c.caption.map((part, i) => (
            <span key={part} className="whitespace-nowrap">
              {i > 0 && <span aria-hidden> · </span>}
              {part}
            </span>
          ))}
        </p>

        <p className="t-body mt-[6cqw]">{c.signoff}</p>
        <p className="mt-[1cqw] flex items-baseline justify-center gap-[2.2cqw]">
          <span className="t-name text-[clamp(2.3rem,9cqw,3.4rem)]!">{invite.gate.groom}</span>
          <span className="t-honorific text-gold">{invite.gate.joiner}</span>
          <span className="t-name text-[clamp(2.3rem,9cqw,3.4rem)]!">{invite.gate.bride}</span>
        </p>
        <p className="t-sub mt-[1.6cqw]">{c.families}</p>
      </div>
    </Card>
  )
}
