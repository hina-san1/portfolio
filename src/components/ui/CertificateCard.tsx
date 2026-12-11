import { ArrowUpRight, Calendar, ZoomIn } from 'lucide-react'
import { useState } from 'react'
import type { Certificate } from '../../data/certificates.ts'
import { cn } from '../../lib/cn.ts'
import CertificateModal from './CertificateModal.tsx'

type CertificateCardProps = {
  certificate: Certificate
  featured?: boolean
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

// The time stops a bare date being read as UTC and shifting a day
function formatDate(isoDate: string) {
  return dateFormat.format(new Date(`${isoDate}T00:00`))
}

function CertificateCard({
  certificate,
  featured = false,
}: CertificateCardProps) {
  const [open, setOpen] = useState(false)

  const {
    title,
    issuer,
    platform,
    date,
    validUntil,
    credentialId,
    verifyUrl,
    image,
  } = certificate

  return (
    // AOS owns the li's transition, so the hover scale lives on the inner div
    <li data-aos="fade-up" className={cn(featured && 'md:col-span-2')}>
      <div
        className={cn(
          'flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-surface-2 shadow-xl shadow-graphite-950/5 transition duration-300 hover:scale-103',
          featured &&
            'gap-6 bg-tile p-6 text-graphite-0 md:flex-row md:items-center md:p-8',
        )}
      >
        {/* Inset outline: the card's overflow-hidden clips an outer one */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            'group relative block w-full overflow-hidden focus-visible:-outline-offset-2',
            featured && 'rounded-xl md:w-auto md:min-w-0 md:flex-1',
          )}
        >
          <img
            src={image}
            alt={`View ${title} certificate`}
            width={1200}
            height={927}
            loading="lazy"
            className="aspect-4/3 w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-graphite-950/30 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="flex items-center gap-2 rounded-full bg-graphite-0 px-4 py-2 text-sm font-semibold text-graphite-850 shadow-lg">
              <ZoomIn className="size-4" />
              View certificate
            </span>
          </span>
        </button>

        <div
          className={cn(
            'flex flex-1 flex-col gap-2 p-5',
            featured && 'gap-3 p-0 md:flex-1',
          )}
        >
          {featured && (
            <p className="self-start rounded-full bg-graphite-0/15 px-3 py-1 text-xs font-semibold tracking-widest uppercase">
              Latest
            </p>
          )}

          <p
            className={cn(
              'text-xs font-semibold tracking-widest text-label uppercase',
              featured && 'text-graphite-200',
            )}
          >
            {issuer} · {platform}
          </p>

          <h3
            className={cn(
              'text-base leading-snug font-semibold',
              featured && 'text-xl md:text-2xl',
            )}
          >
            {title}
          </h3>

          <p
            className={cn(
              'flex items-center gap-2 text-sm text-ink-muted',
              featured && 'text-graphite-200',
            )}
          >
            <Calendar aria-hidden="true" className="size-4 shrink-0" />
            <time dateTime={date}>{formatDate(date)}</time>
          </p>

          {validUntil && (
            <p
              className={cn(
                'text-xs text-ink-muted',
                featured && 'text-graphite-200',
              )}
            >
              Valid until{' '}
              <time dateTime={validUntil} className="font-medium">
                {formatDate(validUntil)}
              </time>
            </p>
          )}

          {credentialId && (
            <p
              className={cn(
                'text-xs text-ink-muted',
                featured && 'text-graphite-200',
              )}
            >
              Credential ID: <span className="font-medium">{credentialId}</span>
            </p>
          )}

          <a
            href={verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'mt-auto flex items-center gap-1.5 self-start pt-4 text-sm font-semibold underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-ink',
              featured &&
                'mt-2 rounded-full bg-graphite-0 px-5 py-2.5 text-graphite-850 no-underline transition hover:bg-graphite-100 active:scale-95',
            )}
          >
            Verify credential
            <span className="sr-only"> for {title}</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      {open && (
        <CertificateModal
          certificate={certificate}
          onClose={() => setOpen(false)}
        />
      )}
    </li>
  )
}

export default CertificateCard
