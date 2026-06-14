"use client"

import { useState } from "react"
import { Clock, Database, Plus, Pencil, Trash2, Gauge } from "lucide-react"
import { limitProfiles, type LimitProfile } from "@/lib/voucher-profiles"

export function ProfilesView() {
  const [profiles, setProfiles] = useState<LimitProfile[]>(limitProfiles)
  const [creating, setCreating] = useState(false)
  const [type, setType] = useState<"time" | "volume">("time")
  const [name, setName] = useState("")
  const [limit, setLimit] = useState("")
  const [speed, setSpeed] = useState("")

  function resetForm() {
    setName("")
    setLimit("")
    setSpeed("")
    setType("time")
    setCreating(false)
  }

  function handleCreate() {
    if (!name.trim() || !limit.trim()) return
    setProfiles((prev) => [
      ...prev,
      {
        id: `p${Date.now()}`,
        name: name.trim(),
        type,
        limit: limit.trim(),
        speed: speed.trim() || "Unlimited",
        vouchers: 0,
      },
    ])
    resetForm()
  }

  return (
    <section aria-label="Voucher Profiles" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between px-1">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Voucher Profiles
        </h2>
        <span className="text-xs text-muted-foreground">{profiles.length} profiles</span>
      </div>

      <p className="px-1 text-[11px] leading-relaxed text-muted-foreground">
        Define reusable limits by time or data. Vouchers are generated from these profiles.
      </p>

      {profiles.map((p) => (
        <article key={p.id} className="flex items-center gap-3 rounded-lg bg-[#1E1E1E] px-3 py-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
            {p.type === "time" ? (
              <Clock className="size-4" aria-hidden />
            ) : (
              <Database className="size-4" aria-hidden />
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="truncate text-sm font-medium text-foreground">{p.name}</span>
            <span className="flex items-center gap-2 truncate text-[11px] text-muted-foreground">
              <span>{p.type === "time" ? "Time" : "Data"} • {p.limit}</span>
              <span className="flex items-center gap-1">
                <Gauge className="size-3" aria-hidden />
                {p.speed}
              </span>
            </span>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            <span className="text-[11px] text-muted-foreground">
              {p.vouchers} voucher{p.vouchers === 1 ? "" : "s"}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={`Edit ${p.name}`}
                className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
              >
                <Pencil className="size-3.5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label={`Delete ${p.name}`}
                onClick={() => setProfiles((prev) => prev.filter((x) => x.id !== p.id))}
                className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="size-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </article>
      ))}

      {creating ? (
        <div className="flex flex-col gap-4 rounded-xl bg-[#1E1E1E] p-4">
          <h3 className="text-sm font-semibold text-foreground">New Profile</h3>

          {/* Type toggle */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] text-muted-foreground">Limit type</span>
            <div className="grid grid-cols-2 gap-2">
              {(["time", "volume"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                    type === t
                      ? "border-primary/50 bg-primary/10 text-foreground"
                      : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t === "time" ? <Clock className="size-3.5" aria-hidden /> : <Database className="size-3.5" aria-hidden />}
                  {t === "time" ? "Time-Based" : "Data-Based"}
                </button>
              ))}
            </div>
          </div>

          <Field label="Profile name" value={name} onChange={setName} placeholder="e.g. 1 Day Access" />
          <Field
            label={type === "time" ? "Time limit" : "Data limit"}
            value={limit}
            onChange={setLimit}
            placeholder={type === "time" ? "e.g. 24 hours" : "e.g. 2 GB"}
          />
          <Field label="Speed cap (optional)" value={speed} onChange={setSpeed} placeholder="e.g. 10 Mbps" />

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleCreate}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Save Profile
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg px-4 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-[#1E1E1E]/40 px-4 py-4 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <Plus className="size-4" aria-hidden />
          Create Profile
        </button>
      )}
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] text-muted-foreground">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/50 focus:outline-none"
      />
    </label>
  )
}
