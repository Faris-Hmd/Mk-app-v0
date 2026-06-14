type Stat = {
  label: string
  value: number
  tone?: "default" | "success" | "warning"
}

const stats: Stat[] = [
  { label: "Total", value: 12, tone: "default" },
  { label: "Unused", value: 9, tone: "success" },
  { label: "Active", value: 3, tone: "warning" },
]

const toneClass: Record<NonNullable<Stat["tone"]>, string> = {
  default: "text-foreground",
  success: "text-success",
  warning: "text-warning",
}

export function BatchOverview() {
  return (
    <section
      aria-label="Batch overview"
      className="grid grid-cols-3 rounded-2xl border border-border bg-card px-2 py-6"
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`flex flex-col items-center gap-1 ${
            i < stats.length - 1 ? "border-r border-border" : ""
          }`}
        >
          <span className={`text-4xl font-semibold tracking-tight ${toneClass[stat.tone ?? "default"]}`}>
            {stat.value}
          </span>
          <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
        </div>
      ))}
    </section>
  )
}
