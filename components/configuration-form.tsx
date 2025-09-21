'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Settings } from 'lucide-react'
import { motion } from 'framer-motion'

const SOURCE_TOOLS = [
  { value: 'farcaster', label: 'Farcaster' },
  { value: 'twitter', label: 'Twitter' },
  { value: 'discord', label: 'Discord' },
]

const DESTINATION_TOOLS = [
  { value: 'google-sheets', label: 'Google Sheets' },
  { value: 'notion', label: 'Notion' },
  { value: 'discord', label: 'Discord Channel' },
  { value: 'email', label: 'Email' },
]

export function ConfigurationForm() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    sourceTool: '',
    destinationTool: '',
    triggerCondition: '',
    action: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/automations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsExpanded(false)
        setFormData({
          sourceTool: '',
          destinationTool: '',
          triggerCondition: '',
          action: '',
        })
        // In a real app, you might want to refresh the automation list here
        window.location.reload()
      } else {
        console.error('Failed to create automation')
      }
    } catch (error) {
      console.error('Error creating automation:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Create New Automation
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!isExpanded ? (
          <Button
            onClick={() => setIsExpanded(true)}
            className="w-full"
            variant="outline"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Automation
          </Button>
        ) : (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sourceTool">Source Tool</Label>
                <Select
                  value={formData.sourceTool}
                  onValueChange={(value) =>
                    setFormData({ ...formData, sourceTool: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    {SOURCE_TOOLS.map((tool) => (
                      <SelectItem key={tool.value} value={tool.value}>
                        {tool.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="destinationTool">Destination Tool</Label>
                <Select
                  value={formData.destinationTool}
                  onValueChange={(value) =>
                    setFormData({ ...formData, destinationTool: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {DESTINATION_TOOLS.map((tool) => (
                      <SelectItem key={tool.value} value={tool.value}>
                        {tool.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="triggerCondition">Trigger Condition</Label>
              <Textarea
                id="triggerCondition"
                placeholder="e.g., When someone casts containing '#degen'"
                value={formData.triggerCondition}
                onChange={(e) =>
                  setFormData({ ...formData, triggerCondition: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="action">Action</Label>
              <Textarea
                id="action"
                placeholder="e.g., Append row with cast author and text to Google Sheet"
                value={formData.action}
                onChange={(e) =>
                  setFormData({ ...formData, action: e.target.value })
                }
                required
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create Automation'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsExpanded(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </motion.form>
        )}
      </CardContent>
    </Card>
  )
}

