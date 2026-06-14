"use client"

import { useState } from "react"
import { Printer, Bell, Moon, Wifi, ChevronRight, LogOut } from "lucide-react"

type ToggleRow = { icon: typeof Bell; label: string; desc: string; key: string }
type LinkRow = { icon: typeof Printer; label: string; value: string }

const toggles: ToggleRow[] = [
  { icon: Bell, label: "Notifications", desc: "Alerts when vouchers run low", key: "notif" },
  { icon: Moon, label: "Dark Mode", desc: "Always use dark theme", key: "dark" },
  { icon: Wifi, label: "Auto-reconnect", desc: "Rejoin hotspot on drop", key: "auto" },
]

const links: LinkRow[] = [
  { icon: Printer, label: "Default Printer", value: "Brother QL-820" },
  { icon: Wifi, label: "Hotspot Profile", value: "QEMU Ubuntu" },
]

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${
        on ? "bg-primary" : "bg-secondary"
      }`}
    >
      <span
        className={`absolute top-0.5 size-5 rounded-full bg-foreground transition-transform ${
          on ? "translate-x-[18px]" : "translate-x-0.5"
        }`}
      />
    </button>
  )
}

export function SettingsView() {
  const [state, setState] = useState<Record<string, boolean>>({ notif: true, dark: true, auto: false })

  return (
    <section aria-label="Settings" className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h2 className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Preferences
        </h2>
        <div className="flex flex-col rounded-xl bg-[#1E1E1E]">
          {toggles.map((t, i) => {
            const Icon = t.icon
            return (
              <div
                key={t.key}
                className={`flex items-center gap-3 p-4 ${i > 0 ? "border-t border-border" : ""}`}
              >
                <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-medium text-foreground">{t.label}</span>
                  <span className="truncate text-[11px] text-muted-foreground">{t.desc}</span>
                </div>
                <Toggle
                  on={!!state[t.key]}
                  label={t.label}
                  onClick={() => setState((s) => ({ ...s, [t.key]: !s[t.key] }))}
                />
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Devices
        </h2>
        <div className="flex flex-col rounded-xl bg-[#1E1E1E]">
          {links.map((l, i) => {
            const Icon = l.icon
            return (
              <button
                key={l.label}
                type="button"
                className={`flex items-center gap-3 p-4 text-left ${
                  i > 0 ? "border-t border-border" : ""
                }`}
              >
                <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <span className="flex-1 text-sm font-medium text-foreground">{l.label}</span>
                <span className="text-[11px] text-muted-foreground">{l.value}</span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              </button>
            )
          })}
        </div>
      </div>

      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-xl bg-[#1E1E1E] p-4 text-sm font-medium text-destructive transition-colors hover:bg-secondary"
      >
        <LogOut className="size-4" aria-hidden />
        Sign Out
      </button>

      <p className="text-center text-[11px] text-muted-foreground">Batch &amp; Print v1.4.2</p>
    </section>
  )
}
