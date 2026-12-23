import { Ceremonies } from '@/components/ceremonies'
import { Countdown } from '@/components/countdown'
import { Gate } from '@/components/gate'
import { Invitation } from '@/components/invitation'
import { RevealObserver } from '@/components/reveal-observer'
import { invite } from '@/lib/invite'

export default function Home() {
  return (
    <>
      <Gate />
      <main id="invite" tabIndex={-1} className="flex flex-col gap-3 py-3 outline-none sm:gap-12 sm:px-6 sm:py-12">
        <Invitation />
        <Ceremonies />
        <Countdown />
        <footer className="pt-4 pb-8 text-center font-heading text-sm font-semibold tracking-wide text-gold/80 sm:pt-2">
          {invite.footer}
        </footer>
      </main>
      <RevealObserver />
    </>
  )
}
