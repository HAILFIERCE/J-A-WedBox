import { Card } from '@/components/card'
import { Divider, Ganesha, Invocation } from '@/components/ornaments'
import { invite } from '@/lib/invite'

function Lines({ lines, className = '' }: { lines: readonly string[]; className?: string }) {
  return (
    <p className={className}>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  )
}

/** Page one of the card: the invitation itself. */
export function Invitation() {
  const { invitation: c } = invite

  return (
    <Card id="nimantran" labelledBy="nimantran-heading" flowers="corners" padBottom={13} className="reveal">
      <Invocation className="max-w-[34cqw]" />
      <Ganesha className="mt-[2.4cqw] w-[13.5cqw] max-w-[5.2rem]" />

      <h2 id="nimantran-heading" className="t-heading mt-[3.2cqw]">
        {c.heading}
      </h2>
      <Lines lines={c.intro} className="t-body mt-1" />

      <Divider className="mt-[3.4cqw]" />

      <p className="mt-[2.6cqw] flex items-baseline justify-center gap-2">
        <span className="t-honorific">{c.groom.honorific}</span>
        <span className="t-name">{c.groom.name}</span>
      </p>
      <Lines lines={c.groom.family} className="t-small mt-1" />

      <p className="t-sub mt-[2.6cqw]">{c.joiner}</p>

      <p className="mt-[1.6cqw] flex items-baseline justify-center gap-2">
        <span className="t-honorific">{c.bride.honorific}</span>
        <span className="t-name">{c.bride.name}</span>
      </p>
      <Lines lines={c.bride.family} className="t-small mt-1" />

      <Divider className="mt-[3.4cqw]" />

      <p className="t-date mt-[2.8cqw]">{c.date}</p>
      <Lines lines={c.blessing} className="t-body mt-1" />

      <Divider className="mt-[3.4cqw]" />

      <h3 className="t-sub mt-[2.4cqw]">
        <span aria-hidden>॥ </span>
        {c.hostsHeading}
        <span aria-hidden> ॥</span>
      </h3>

      <div className="t-small mx-[-5cqw] mt-[1.6cqw] grid w-[calc(100%+10cqw)] gap-[2.4cqw] @lg:grid-cols-[1fr_1px_1fr] @lg:gap-[3cqw]">
        <ul className="@lg:text-right">
          {c.hosts.left.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <span className="rule-v hidden @lg:block" aria-hidden />
        <ul className="@lg:text-left">
          {c.hosts.right.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
      <ul className="t-small mt-[2.4cqw]">
        {c.hosts.children.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </Card>
  )
}
