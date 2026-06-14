"use client"

import { useState } from "react"
import { Clock, Database, Gauge, Ticket } from "lucide-react"
import { limitProfiles } from "@/lib/voucher-profiles"

export function VouchersView() {
  const [selectedId, setSelectedId] = useState(limitProfiles[0]?.id ?? "")
  const [count, setCount] = useState(5)

  const selected = limitProfiles.find((p) => p.id === selectedId)

  return (
    <section aria-label="Generate Vouchers" className="flex flex-col gap-4">
      {/* Step 1: choose profile */}
      <div className="flex flex-col gap-2">
        <h2 className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1 · Select Profile
        </h2>
        <div className="flex flex-col gap-1.5">
          {limitProfiles.map((p) => {
            const active = p.id === selectedId
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? "border-primary/50 bg-primary/10"
                    : "border-transparent bg-[#1E1E1E] hover:bg-[#252525]"
                }`}
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
                  {p.type === "time" ? (
                    <Clock className="size-4" aria-hidden />
                  ) : (
                    <Database className="size-4" aria-hidden />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span className="truncate text-sm font-medium text-foreground">{p.name}</span>
                  <span className="flex shrink-0 items-center gap-2 text-[11px] text-muted-foreground">
                    <span>{p.limit}</span>
                    <span className="flex items-center gap-1">
                      <Gauge className="size-3" aria-hidden />
                      {p.speed}
                    </span>
                  </span>
                </div>
                <span
                  className={`size-4 shrink-0 rounded-full border-2 ${
                    active ? "border-primary bg-primary" : "border-border"
                  }`}
                  aria-hidden
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Step 2: count */}
      <div className="flex flex-col gap-2">
        <h2 className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2 · Number of Vouchers
        </h2>
        <div className="flex items-center gap-2 rounded-lg bg-[#1E1E1E] px-3 py-2.5">
          <div className="flex flex-1 items-baseline justify-center gap-1.5">
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              value={count}
              onChange={(e) => {
                const v = Number.parseInt(e.target.value, 10)
                setCount(Number.isNaN(v) ? 1 : Math.min(100, Math.max(1, v)))
              }}
              aria-label="Number of vouchers"
              className="w-16 bg-transparent text-center text-2xl font-semibold tabular-nums tracking-tight text-foreground outline-none focus:text-primary [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <span className="text-[11px] text-muted-foreground">vouchers</span>
          </div>
        </div>
      </div>

      {/* Generate */}
      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Ticket className="size-4" aria-hidden />
        Generate {count} {selected ? `· ${selected.name}` : ""}
      </button>
    </section>
  )
}
