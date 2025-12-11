# FreeSpeech

Real-time conversational co-pilot for mute users, powered by ElevenLabs Conversational AI 2.0.

## Overview

FreeSpeech is an assistive communication tool that helps mute individuals participate in real-time conversations. It uses ElevenLabs' advanced conversational AI to:

- Listen to what others say (speech-to-text)
- Generate contextually appropriate reply options
- Speak responses using the user's cloned voice
- Support custom text input and research capabilities

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **AI Platform**: ElevenLabs Conversational AI 2.0
- **Backend**: Convex (serverless database & functions)
- **Auth**: Clerk
- **APIs**: Tavily (web search), Google Places (restaurants)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Accounts for: Clerk, Convex, ElevenLabs, Tavily (optional), Google Cloud (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FreeSpeech
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your API keys
   ```

4. **Set up Convex**
   ```bash
   npx convex dev
   # Follow the prompts to create a new project
   ```

5. **Configure ElevenLabs Agent**
   - Go to [ElevenLabs Dashboard](https://elevenlabs.io/app/conversational-ai)
   - Create a new Conversational AI agent
   - Configure system prompt, tools, and settings (see spec document)
   - Copy the Agent ID to `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`

6. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── layout.tsx                    # Root layout
├── page.tsx                      # Landing page
├── (auth)/                       # Auth pages (sign-in, sign-up)
├── (app)/                        # Protected app routes
│   ├── onboarding/               # User onboarding flow
│   ├── conversation/             # Main conversation interface
│   ├── history/                  # Conversation history
│   └── settings/                 # User settings
├── api/                          # API routes
│   ├── tools/                    # Server tool webhooks
│   └── elevenlabs/               # ElevenLabs integration
└── components/                   # React components
    └── conversation/             # Conversation UI components

convex/
├── schema.ts                     # Database schema
├── users.ts                      # User queries/mutations
├── voice.ts                      # Voice cloning functions
├── conversations.ts              # Conversation logs
└── analytics.ts                  # Analytics tracking
```

## Features Roadmap

### Phase 1: Hackathon MVP (8-10 hours)
- [x] Project setup
- [ ] ElevenLabs agent configuration
- [ ] Main conversation interface
- [ ] Smart reply buttons
- [ ] Custom text input
- [ ] Basic voice setup

### Phase 2: Voice Cloning (4-6 hours)
- [ ] Voice sample recording
- [ ] ElevenLabs voice cloning integration
- [ ] Per-user voice override
- [ ] Settings page

### Phase 3: Research & Memory (4-6 hours)
- [ ] Web search server tool
- [ ] Research panel UI
- [ ] Conversation history
- [ ] Pattern learning

### Phase 4: Polish & Production
- [ ] Error handling
- [ ] Accessibility improvements
- [ ] Rate limiting
- [ ] Analytics dashboard
- [ ] Mobile PWA

## Documentation

For detailed architecture and implementation details, see [freespeech-elevenlabs-2.0-spec.md](./freespeech-elevenlabs-2.0-spec.md)

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
