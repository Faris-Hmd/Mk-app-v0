import { Cpu, Users, Clock } from "lucide-react"

function Divider() {
  return <span aria-hidden className="text-border">|</span>
}

export function StatusLine() {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
        <span>
          Active Profile: <span className="text-foreground/80">QEMU Ubuntu</span>
        </span>
        <Divider />
        <span className="flex items-center gap-1.5">
          <Users className="size-3.5" aria-hidden />
          <span className="text-success">1 Online</span>
        </span>
        <Divider />
        <span className="flex items-center gap-1.5">
          <Cpu className="size-3.5" aria-hidden />
          RAM: <span className="text-foreground/80">222/512MB</span>
        </span>
        <Divider />
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" aria-hidden />
          Uptime: <span className="text-foreground/80">3h 28m</span>
        </span>
      </div>
      <span className="flex items-center gap-1.5 text-xs font-medium text-foreground/80">
        <span className="size-1.5 rounded-full bg-success" aria-hidden />
        dell hotspot
      </span>
    </div>
  )
}
