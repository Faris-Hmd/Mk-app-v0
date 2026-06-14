import { BatchOverview } from "@/components/batch-overview"
import { BatchCard, type Batch } from "@/components/batch-card"

const timeBatches: Batch[] = [
  {
    count: 5,
    title: "1 Day Access",
    created: "2026-06-13 • 09:19",
    unused: 3,
    active: 2,
  },
]

const volumeBatches: Batch[] = [
  {
    count: 2,
    title: "500 MB Limit",
    created: "2026-06-12 • 16:42",
    unused: 2,
    active: 0,
  },
  {
    count: 5,
    title: "2 GB Limit",
    created: "2026-06-11 • 11:05",
    unused: 4,
    active: 1,
  },
]

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {children}
    </h2>
  )
}

export function BatchView() {
  return (
    <div className="flex flex-col gap-6">
      <BatchOverview />

      <section className="flex flex-col gap-2">
        <SectionHeader>Time-Based Batches</SectionHeader>
        {timeBatches.map((batch, i) => (
          <BatchCard key={i} batch={batch} />
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <SectionHeader>Volume-Based Batches</SectionHeader>
        {volumeBatches.map((batch, i) => (
          <BatchCard key={i} batch={batch} />
        ))}
      </section>
    </div>
  )
}
