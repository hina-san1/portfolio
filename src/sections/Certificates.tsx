import CertificateCard from '../components/ui/CertificateCard.tsx'
import { certificates } from '../data/certificates.ts'

// ISO dates sort correctly as plain strings
const newestFirst = [...certificates].sort((a, b) =>
  b.date.localeCompare(a.date),
)

function Certificates() {
  return (
    <section id="certificates" className="px-4 py-16 md:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        {/* Header */}
        <div data-aos="fade-up" className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-label uppercase">
              <span aria-hidden="true" className="h-0.5 w-6 bg-charcoal" />
              My certificates
            </p>
            <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
              Certificates & Credentials
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            Courses and certifications from Google, Meta, Certiport and more —
            newest first, each one verifiable.
          </p>
        </div>

        {/* Cards */}
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {newestFirst.map((certificate, index) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              featured={index === 0}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certificates
