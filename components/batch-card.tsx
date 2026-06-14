import { Calendar, Printer, Trash2 } from "lucide-react"

export type Batch = {
  count: number
  title: string
  created: string
  unused: number
  active: number
}

export function BatchCard({ batch }: { batch: Batch }) {
  return (
    <article className="flex items-center gap-3 rounded-lg bg-[#1E1E1E] px-3 py-2.5">
      {/* Left: voucher count */}
      <div className="flex w-9 shrink-0 flex-col items-center">
        <span className="text-xl font-semibold leading-none tracking-tight text-foreground">
          {batch.count}
        </span>
        <span className="mt-0.5 text-[10px] leading-none text-muted-foreground">vouchers</span>
      </div>

      {/* Center: info stack */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 border-l border-border pl-3">
        <h3 className="truncate text-sm font-medium text-foreground">{batch.title}</h3>
        <p className="flex items-center gap-2 text-[11px] leading-none">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="size-3 shrink-0" aria-hidden />
            <span className="truncate">{batch.created}</span>
          </span>
          <span className="text-border">|</span>
          <span className="whitespace-nowrap">
            <span className="text-success">{batch.unused}</span>
            <span className="text-muted-foreground"> / </span>
            <span className="text-warning">{batch.active}</span>
          </span>
        </p>
      </div>

      {/* Right: actions */}
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Printer className="size-3.5" aria-hidden />
          Print
        </button>
        <button
          type="button"
          aria-label="Delete batch"
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Trash2 className="size-3.5" aria-hidden />
        </button>
      </div>
    </article>
  )
}
