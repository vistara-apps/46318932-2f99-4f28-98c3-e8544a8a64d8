# FlowSync - Automate Your Workflows

Automate your workflows, sync your data, amplify your productivity.

## Overview

FlowSync is a Base MiniApp that enables users to create automated workflows between different social and productivity tools, with a focus on Farcaster integration.

## Features

### Core Features

1. **Automated Data Entry/Sync**
   - Seamlessly sync data between Farcaster and other tools
   - Import Farcaster mentions to spreadsheets
   - Export event sign-ups to community channels

2. **Workflow Task Orchestration**
   - Streamline multi-step processes within Farcaster
   - Conditional logic and hand-offs
   - Community engagement automation

3. **Contextual Information Retrieval**
   - Fetch user profile data from Farcaster
   - Display follower counts and activity
   - Enrich interactions with relevant context

## Business Model

- **Micro-transactions**: Pay-per-automation-instance (0.10 - 0.50 ETH/DEGEN per run)
- **Tiered pricing** for higher volumes
- **Freemium** with limited free runs

## Technical Architecture

### Data Model

```typescript
// User
{
  id: string
  farcasterId: string
  ethAddress?: string
  connectedWallets?: string
  automationCredits: number
}

// Automation
{
  id: string
  userId: string
  sourceTool: string
  destinationTool: string
  triggerCondition: string
  action: string
  isActive: boolean
  lastRun?: Date
  runCount: number
}

// Integration
{
  id: string
  userId: string
  toolName: string
  credentials: string // Encrypted
  status: string
}
```

### API Endpoints

#### Automations

- `GET /api/automations` - List user's automations
- `POST /api/automations` - Create new automation
- `PUT /api/automations/[id]` - Update automation (toggle active/inactive)
- `DELETE /api/automations/[id]` - Delete automation
- `POST /api/automations/[id]/run` - Execute automation

#### User

- `GET /api/user/credits` - Get user's automation credits

### Supported Tools

**Source Tools:**
- Farcaster
- Twitter
- Discord

**Destination Tools:**
- Google Sheets
- Notion
- Discord Channels
- Email

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up database:
```bash
npx prisma generate
npx prisma db push
```

3. Configure environment variables:
```env
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key
```

4. Run development server:
```bash
npm run dev
```

## Deployment

This is a Base MiniApp designed to run within the Farcaster ecosystem. Deploy to Vercel or similar platform that supports Next.js.

## Security

- API credentials are encrypted before storage
- User authentication via Farcaster
- Credit-based usage limits
- Secure external API integrations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License

