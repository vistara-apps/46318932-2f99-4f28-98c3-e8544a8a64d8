import { NextRequest, NextResponse } from 'next/server'

// Mock data for demonstration - in production, use a real database
let mockAutomations = [
  {
    id: '1',
    userId: 'user-1',
    sourceTool: 'Farcaster',
    destinationTool: 'Google Sheets',
    triggerCondition: 'Cast contains #degen',
    action: 'Append row with cast data',
    isActive: true,
    runCount: 5,
    lastRun: new Date('2024-01-15T10:30:00Z'),
    createdAt: new Date('2024-01-10T09:00:00Z'),
    updatedAt: new Date('2024-01-15T10:30:00Z'),
  },
]

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { isActive } = body

    const automationIndex = mockAutomations.findIndex(auto => auto.id === params.id)

    if (automationIndex === -1) {
      return NextResponse.json({ error: 'Automation not found' }, { status: 404 })
    }

    mockAutomations[automationIndex] = {
      ...mockAutomations[automationIndex],
      isActive,
      updatedAt: new Date(),
    }

    return NextResponse.json(mockAutomations[automationIndex])
  } catch (error) {
    console.error('Error updating automation:', error)
    return NextResponse.json(
      { error: 'Failed to update automation' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const automationIndex = mockAutomations.findIndex(auto => auto.id === params.id)

    if (automationIndex === -1) {
      return NextResponse.json({ error: 'Automation not found' }, { status: 404 })
    }

    mockAutomations.splice(automationIndex, 1)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting automation:', error)
    return NextResponse.json(
      { error: 'Failed to delete automation' },
      { status: 500 }
    )
  }
}

