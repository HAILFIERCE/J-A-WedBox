import { Card } from '@/components/card'
import { Divider, EventGlyph, Invocation, Ribbon, Sparkle } from '@/components/ornaments'
import { invite } from '@/lib/invite'

type Day = (typeof invite.ceremonies.days)[number]
type Event = Day['events'][number]

function EventItem({ event }: { event: Event }) {
  return (
    <li className="flex flex-col items-center">
      <EventGlyph icon={event.icon} />
      <span className="event-name mt-[1.4cqw]">{event.name}</span>
      <time className="event-time" dateTime={event.startsAt}>
        {event.time}
      </time>
    </li>
  )
}

/** Page two of the card: the programme of ceremonies. */
export function Ceremonies() {
  const { ceremonies: c } = invite
  const [first, second] = c.days

  return (
    <Card id="karyakram" labelledBy="karyakram-heading" flowers="bed" leafRightHigh className="reveal" innerClassName="pad-bed">
      <Invocation className="max-w-[34cqw]" />
      <Divider className="mt-[1.4cqw] w-[22cqw]!" />

      <h2 id="karyakram-heading" className="t-heading mt-[14cqw] text-[clamp(1.9rem,7.6cqw,2.75rem)]! leading-[1.1]! @lg:mt-[2.2cqw]">
        <span className="block">{c.heading[0]}</span>
        <span className="block">{c.heading[1]}</span>
      </h2>
      <p className="t-gold-heading mt-[2cqw] text-[clamp(1.02rem,3.6cqw,1.3rem)] leading-snug">
        <span className="block">{c.welcome[0]}</span>
        <span className="block">{c.welcome[1]}</span>
      </p>

      <Ribbon className="mt-[4cqw]">{first.date}</Ribbon>
      <ul className="mt-[3.4cqw] grid w-full grid-cols-[1fr_1px_1fr] gap-x-[3cqw]">
        <EventItem event={first.events[0]} />
        <span className="rule-v" aria-hidden />
        <EventItem event={first.events[1]} />
      </ul>

      <Ribbon className="mt-[5cqw]">{second.date}</Ribbon>
      <div className="relative mt-[3.4cqw] w-[calc(100%+6cqw)]">
        <ul className="grid grid-cols-2 gap-y-[6cqw]">
          {second.events.map((event) => (
            <EventItem key={event.name} event={event} />
          ))}
        </ul>
        {/* The gold cross and star between the four ceremonies. */}
        <span className="rule-v absolute top-0 bottom-0 left-1/2" aria-hidden />
        <span className="rule-h absolute top-1/2 right-0 left-0" aria-hidden />
        <Sparkle className="absolute top-1/2 left-1/2 w-[11cqw] max-w-[3.6rem] -translate-x-1/2 -translate-y-1/2" />
      </div>
    </Card>
  )
}
