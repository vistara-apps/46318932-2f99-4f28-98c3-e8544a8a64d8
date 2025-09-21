'use client'

import { AppShell } from '@/components/app-shell'
import { CreditBalance } from '@/components/credit-balance'
import { AutomationList } from '@/components/automation-list'
import { ConfigurationForm } from '@/components/configuration-form'

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-6">
        <CreditBalance />
        <ConfigurationForm />
        <AutomationList />
      </div>
    </AppShell>
  )
}

