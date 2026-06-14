"use client"

import { useState } from "react"
import { StatusLine } from "@/components/status-line"
import { BatchView } from "@/components/batch-view"
import { VouchersView } from "@/components/vouchers-view"
import { ProfilesView } from "@/components/profiles-view"
import { UsersView } from "@/components/users-view"
import { SettingsView } from "@/components/settings-view"
import { BottomNav, type TabId } from "@/components/bottom-nav"
import { Ticket } from "lucide-react"

const titles: Record<TabId, string> = {
  vouchers: "Vouchers",
  profiles: "Profiles",
  batch: "Batch & Print",
  users: "Users",
  settings: "Settings",
}

export default function Page() {
  const [tab, setTab] = useState<TabId>("batch")

  return (
    <main className="mx-auto min-h-screen max-w-md bg-background px-5 pb-28 pt-8 text-foreground">
      <header className="mb-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Ticket className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight">HotSpot Manager</span>
            <span className="text-[11px] text-muted-foreground">{titles[tab]}</span>
          </div>
        </div>
        <div className="mt-4">
          <StatusLine />
        </div>
      </header>

      {tab === "batch" && <BatchView />}
      {tab === "vouchers" && <VouchersView />}
      {tab === "profiles" && <ProfilesView />}
      {tab === "users" && <UsersView />}
      {tab === "settings" && <SettingsView />}

      <BottomNav active={tab} onChange={setTab} />
    </main>
  )
}
