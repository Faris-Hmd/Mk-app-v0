export type LimitProfile = {
  id: string
  name: string
  type: "time" | "volume"
  limit: string
  speed: string
  vouchers: number
}

export const limitProfiles: LimitProfile[] = [
  { id: "p1", name: "1 Day Access", type: "time", limit: "24 hours", speed: "10 Mbps", vouchers: 5 },
  { id: "p2", name: "3 Hour Pass", type: "time", limit: "3 hours", speed: "5 Mbps", vouchers: 0 },
  { id: "p3", name: "500 MB Limit", type: "volume", limit: "500 MB", speed: "10 Mbps", vouchers: 2 },
  { id: "p4", name: "2 GB Limit", type: "volume", limit: "2 GB", speed: "20 Mbps", vouchers: 5 },
]
