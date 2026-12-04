import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import type { Certificate } from '../../data/certificates.ts'
import { cn } from '../../lib/cn.ts'

type CertificateModalProps = {
  certificate: Certificate
  onClose: () => void
}

function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const { title, issuer, platform, verifyUrl, image } = certificate
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    // StrictMode runs effects twice, and an open dialog can't be reopened
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // close() fires onClose and returns focus to the image that opened the modal
  const close = () => dialogRef.current?.close()

  // Rendered twice: in the header from md up, below the image on phones
  const renderVerifyLink = (className: string) => (
    <a
      href={verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition active:scale-95',
        className,
      )}
    >
      Verify credential
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  )

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // Only the backdrop targets the dialog itself
        if (event.target === event.currentTarget) close()
      }}
      className="m-auto max-h-11/12 w-fit max-w-11/12 overflow-hidden rounded-3xl bg-surface text-ink shadow-2xl backdrop:bg-graphite-950/70 open:flex open:flex-col"
    >
      <div className="flex items-center gap-3 border-b border-line p-4 md:gap-4 md:px-6">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-widest text-label uppercase">
            {issuer} · {platform}
          </p>
          <h2
            id={titleId}
            className="text-lg leading-snug font-semibold md:text-xl"
          >
            {title}
          </h2>
        </div>
        {renderVerifyLink('hidden bg-surface-2 hover:bg-line md:inline-flex')}
        <button
          type="button"
          onClick={close}
          aria-label="Close certificate"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 transition hover:bg-line active:scale-95"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="min-h-0 overflow-y-auto p-4 md:p-6">
        {/* Leaves room for the header and padding so the whole image fits */}
        <img
          src={image}
          alt={`${title} certificate`}
          width={1200}
          height={927}
          className="mx-auto h-auto max-h-[calc(100svh-13rem)] w-auto max-w-full rounded-xl border border-line"
        />
        {renderVerifyLink(
          'mt-4 flex bg-primary text-on-primary hover:opacity-90 active:opacity-80 md:hidden',
        )}
      </div>
    </dialog>
  )
}

export default CertificateModal
