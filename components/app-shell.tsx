'use client'

import { ReactNode } from 'react'
import { Zap } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold text-text">FlowSync</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Automate your workflows, sync your data, amplify your productivity
          </p>
        </header>

        <main className="max-w-2xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

