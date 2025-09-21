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

export async function GET(request: NextRequest) {
  try {
    // In a real app, get user from session/auth
    const userId = 'user-1' // Mock user ID

    const userAutomations = mockAutomations.filter(auto => auto.userId === userId)

    return NextResponse.json(userAutomations)
  } catch (error) {
    console.error('Error fetching automations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch automations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sourceTool, destinationTool, triggerCondition, action } = body

    // In a real app, get user from session/auth
    const userId = 'user-1' // Mock user ID

    const newAutomation = {
      id: Date.now().toString(),
      userId,
      sourceTool,
      destinationTool,
      triggerCondition,
      action,
      isActive: true,
      runCount: 0,
      lastRun: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    mockAutomations.push(newAutomation)

    return NextResponse.json(newAutomation, { status: 201 })
  } catch (error) {
    console.error('Error creating automation:', error)
    return NextResponse.json(
      { error: 'Failed to create automation' },
      { status: 500 }
    )
  }
}

