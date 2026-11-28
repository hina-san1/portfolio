import type { ReactNode } from 'react'

type BrowserFrameProps = {
  domain: string
  children: ReactNode
}

function BrowserFrame({ domain, children }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-2xl shadow-graphite-950/10">
      <div className="flex items-center gap-3 bg-tile px-4 py-3">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-graphite-200" />
          <span className="size-2.5 rounded-full bg-graphite-200" />
          <span className="size-2.5 rounded-full bg-graphite-200" />
        </div>
        <p className="min-w-0 flex-1 truncate rounded-full bg-graphite-0/15 px-3 py-1 text-xs text-graphite-0">
          {domain}
        </p>
      </div>
      {children}
    </div>
  )
}

export default BrowserFrame
