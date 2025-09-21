import { NextRequest, NextResponse } from 'next/server'

// Mock data for demonstration - in production, use a real database
const mockUsers = {
  'user-1': {
    id: 'user-1',
    farcasterId: 'user-1',
    automationCredits: 10,
  },
}

export async function GET(request: NextRequest) {
  try {
    // In a real app, get user from session/auth
    const userId = 'user-1' // Mock user ID

    const user = mockUsers[userId as keyof typeof mockUsers]

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json({ credits: user.automationCredits })
  } catch (error) {
    console.error('Error fetching user credits:', error)
    return NextResponse.json(
      { error: 'Failed to fetch credits' },
      { status: 500 }
    )
  }
}

