'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { List, Play, Pause, Trash2 } from 'lucide-react'

interface Automation {
  id: string
  sourceTool: string
  destinationTool: string
  triggerCondition: string
  action: string
  isActive: boolean
  runCount: number
  lastRun?: string
  createdAt: string
  updatedAt: string
}

export function AutomationList() {
  const [automations, setAutomations] = useState<Automation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAutomations()
  }, [])

  const fetchAutomations = async () => {
    try {
      const response = await fetch('/api/automations')
      if (response.ok) {
        const data = await response.json()
        setAutomations(data)
      }
    } catch (error) {
      console.error('Error fetching automations:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleAutomation = async (id: string) => {
    try {
      const automation = automations.find(auto => auto.id === id)
      if (!automation) return

      const response = await fetch(`/api/automations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isActive: !automation.isActive }),
      })

      if (response.ok) {
        const updatedAutomation = await response.json()
        setAutomations(automations.map(auto =>
          auto.id === id ? updatedAutomation : auto
        ))
      }
    } catch (error) {
      console.error('Error updating automation:', error)
    }
  }

  const deleteAutomation = async (id: string) => {
    try {
      const response = await fetch(`/api/automations/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setAutomations(automations.filter(auto => auto.id !== id))
      }
    } catch (error) {
      console.error('Error deleting automation:', error)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-center text-muted-foreground">Loading automations...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <List className="h-5 w-5" />
          My Automations
        </CardTitle>
      </CardHeader>
      <CardContent>
        {automations.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            No automations created yet. Create your first automation above!
          </p>
        ) : (
          <div className="space-y-4">
            {automations.map((automation) => (
              <div
                key={automation.id}
                className="border rounded-lg p-4 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">
                        {automation.sourceTool} → {automation.destinationTool}
                      </Badge>
                      <Badge variant={automation.isActive ? 'default' : 'secondary'}>
                        {automation.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium mb-1">
                      {automation.triggerCondition}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {automation.action}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={automation.isActive}
                      onCheckedChange={() => toggleAutomation(automation.id)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteAutomation(automation.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Runs: {automation.runCount}</span>
                  {automation.lastRun && (
                    <span>
                      Last run: {new Date(automation.lastRun).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

