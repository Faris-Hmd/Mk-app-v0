import { Smartphone, Laptop, Tablet } from "lucide-react"

type Client = {
  name: string
  ip: string
  device: "phone" | "laptop" | "tablet"
  online: boolean
  usage: string
  session: string
}

const clients: Client[] = [
  { name: "Galaxy S23", ip: "10.0.0.14", device: "phone", online: true, usage: "1.2 GB", session: "2h 11m" },
  { name: "MacBook Air", ip: "10.0.0.22", device: "laptop", online: false, usage: "640 MB", session: "—" },
  { name: "iPad Mini", ip: "10.0.0.31", device: "tablet", online: false, usage: "210 MB", session: "—" },
]

const deviceIcon = { phone: Smartphone, laptop: Laptop, tablet: Tablet }

export function UsersView() {
  const online = clients.filter((c) => c.online).length

  return (
    <section aria-label="Connected users" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between px-1">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Connected Users
        </h2>
        <span className="text-xs">
          <span className="text-success">{online} online</span>
          <span className="text-muted-foreground"> / {clients.length} total</span>
        </span>
      </div>

      {clients.map((c) => {
        const Icon = deviceIcon[c.device]
        return (
          <article key={c.ip} className="flex items-center gap-3 rounded-lg bg-[#1E1E1E] px-3 py-2.5">
            <div className="relative flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
              <Icon className="size-4" aria-hidden />
              <span
                className={`absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-[#1E1E1E] ${
                  c.online ? "bg-success" : "bg-muted-foreground"
                }`}
                aria-hidden
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="truncate text-sm font-medium text-foreground">{c.name}</span>
              <span className="truncate font-mono text-[11px] text-muted-foreground">{c.ip}</span>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="text-sm font-medium text-foreground/90">{c.usage}</span>
              <span className="text-[11px] text-muted-foreground">{c.session}</span>
            </div>
          </article>
        )
      })}
    </section>
  )
}
