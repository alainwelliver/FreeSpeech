# FreeSpeech MVP – Updated with ElevenLabs Conversational AI 2.0

> Real-time conversational co-pilot for mute users, powered by ElevenLabs Agent 2.0

---

## Executive Summary: Why ElevenLabs 2.0 Changes Everything

**Before (Custom Stack):**
```
Deepgram STT → Claude API → ElevenLabs TTS → Custom Turn-Taking → Manual Orchestration
```

**After (ElevenLabs 2.0):**
```
ElevenLabs Conversational AI 2.0 = All-in-One Platform
├── Built-in ASR (Speech-to-Text)
├── LLM Orchestration (Claude/GPT selectable)
├── Voice Cloning + TTS
├── State-of-the-art Turn-Taking Model
├── Integrated RAG for Memory/Knowledge
├── Client & Server Tools
├── Multimodality (Voice + Text)
└── React SDK with Real-time WebSocket
```

**Impact on Development:**
| Aspect | Custom Stack | ElevenLabs 2.0 |
|--------|--------------|----------------|
| STT Integration | 3-4 hours | Built-in |
| Turn-taking Logic | 4-6 hours | Built-in |
| LLM Orchestration | 2-3 hours | Configured in Dashboard |
| Real-time Streaming | 3-4 hours | React SDK hook |
| Voice Cloning | Separate flow | Same platform |
| **Total Saved** | | **~15+ hours** |

---

## Revised System Architecture

### High-Level Overview

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         CLIENT (Next.js + React)                           │
│                                                                            │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    useConversation() Hook                           │   │
│  │  ├── startSession({ agentId, overrides, dynamicVariables })        │   │
│  │  ├── endSession()                                                   │   │
│  │  ├── sendTextMessage(text)  ← For text input mode                  │   │
│  │  ├── status: "connected" | "disconnected"                          │   │
│  │  ├── isSpeaking: boolean                                           │   │
│  │  └── onMessage: (transcript, agentResponse) => void                │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                            │
│  ┌─────────────┐  ┌─────────────────┐  ┌────────────────────────────────┐  │
│  │  Transcript │  │  Smart Reply    │  │    Custom Input + Sub-Agent    │  │
│  │  Display    │  │  Buttons        │  │    Research Panel              │  │
│  └─────────────┘  └─────────────────┘  └────────────────────────────────┘  │
└───────────────────────────────┬────────────────────────────────────────────┘
                                │
                    WebSocket / WebRTC Connection
                                │
                                ▼
┌────────────────────────────────────────────────────────────────────────────┐
│               ELEVENLABS CONVERSATIONAL AI 2.0 PLATFORM                    │
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                         FreeSpeech Agent                             │  │
│  │                                                                      │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │  │
│  │  │   ASR       │  │   LLM       │  │   TTS       │  │ Turn-Taking │  │  │
│  │  │ (Built-in)  │→ │ (Claude 3.5)│→ │ (Cloned     │→ │   Model     │  │  │
│  │  │             │  │             │  │  Voice)     │  │ (Built-in)  │  │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘  │  │
│  │                                                                      │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐ │  │
│  │  │                    Configured Features                          │ │  │
│  │  │  • Knowledge Base (RAG) - User's communication patterns         │ │  │
│  │  │  • Client Tools - generateSmartReplies, triggerResearch         │ │  │
│  │  │  • Server Tools - webSearch, getRestaurants, etc.               │ │  │
│  │  │  • Dynamic Variables - {{user_name}}, {{communication_style}}   │ │  │
│  │  └─────────────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────────────────┐
│                        CONVEX (Persistence Layer)                          │
│  • User profiles & preferences                                             │
│  • Voice sample storage (for cloning)                                      │
│  • Conversation history & memory                                           │
│  • Smart reply selection patterns (for learning)                           │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## ElevenLabs Agent Configuration

### Agent Setup (Dashboard or API)

```typescript
// Agent configuration structure
const agentConfig = {
  name: "FreeSpeech Co-Pilot",
  
  // LLM Configuration
  llm: {
    provider: "anthropic",
    model: "claude-3-5-sonnet-20241022",
  },
  
  // Voice Configuration - will be overridden per-user with their cloned voice
  voice: {
    voice_id: "default_voice_id", // Placeholder, overridden at runtime
    model: "eleven_turbo_v2_5",   // Low latency for real-time
    stability: 0.5,
    similarity_boost: 0.8,
  },
  
  // System Prompt (core behavior)
  system_prompt: `You are a conversational co-pilot helping a mute person participate in real-time conversations. 

YOUR ROLE:
- Listen to what the other person says (you'll receive their transcribed speech)
- Generate 3 contextually appropriate reply options the user can choose from
- When the user selects a reply or types custom text, speak it naturally

CRITICAL BEHAVIORS:
1. After hearing the other person speak, ALWAYS call the generateSmartReplies tool
2. Generate exactly 3 semantically distinct reply options
3. Keep replies concise (under 15 words) - they will be spoken aloud
4. Match the user's communication style: {{communication_style}}
5. Be contextually aware - replies must make sense given what was just said

USER CONTEXT:
- Name: {{user_name}}
- Communication style: {{communication_style}}
- Relevant memories: {{user_memories}}

When the user says "research [topic]" or triggers the research tool, use the webSearch server tool to find information, then incorporate it into your next reply suggestions.`,

  // First message (silent - agent waits for conversation)
  first_message: "",
  
  // Enable features
  features: {
    multimodal: true,           // Support both voice and text input
    language_detection: true,   // Auto-detect language
  },
};
```

### Client Tools Configuration

These tools are called by the agent and executed on the client side:

```typescript
// Tool 1: Generate Smart Replies (Client Tool)
{
  name: "generateSmartReplies",
  description: "Generate 3 contextually appropriate reply options for the user to choose from. Call this after hearing what the other person said.",
  parameters: {
    type: "object",
    properties: {
      options: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            text: { type: "string", description: "The reply text (under 15 words)" },
            category: { 
              type: "string", 
              enum: ["affirmative", "question", "clarification", "emotional", "informational"],
              description: "The type of response"
            }
          }
        },
        minItems: 3,
        maxItems: 3
      },
      context_summary: {
        type: "string",
        description: "Brief summary of what triggered these replies"
      }
    },
    required: ["options"]
  },
  wait_for_response: false  // Don't block, just update UI
}

// Tool 2: Research Request (Client Tool - triggers UI)
{
  name: "requestResearch",
  description: "When the user needs to look something up mid-conversation (restaurants, facts, etc.), call this to trigger the research panel",
  parameters: {
    type: "object",
    properties: {
      query: { type: "string", description: "What to research" },
      context: { type: "string", description: "Why this is needed" }
    },
    required: ["query"]
  },
  wait_for_response: true  // Wait for research results
}
```

### Server Tools Configuration

These tools make external API calls:

```typescript
// Tool 3: Web Search (Server Tool)
{
  name: "webSearch",
  description: "Search the web for current information. Use when user needs facts, recommendations, or real-time data.",
  type: "webhook",
  webhook_url: "https://your-app.vercel.app/api/tools/web-search",
  method: "POST",
  parameters: {
    type: "object",
    properties: {
      query: { type: "string" },
      num_results: { type: "integer", default: 5 }
    },
    required: ["query"]
  }
}

// Tool 4: Restaurant Search (Server Tool)
{
  name: "findRestaurants",
  description: "Find restaurants based on cuisine, location, and preferences",
  type: "webhook", 
  webhook_url: "https://your-app.vercel.app/api/tools/restaurants",
  method: "POST",
  parameters: {
    type: "object",
    properties: {
      cuisine: { type: "string" },
      location: { type: "string" },
      price_range: { type: "string", enum: ["$", "$$", "$$$", "$$$$"] }
    },
    required: ["location"]
  }
}
```

### Knowledge Base (RAG) Configuration

Upload user-specific documents to personalize responses:

```typescript
// Knowledge base documents per user
const userKnowledgeBase = {
  documents: [
    {
      name: "communication_patterns",
      content: `
        User's typical phrases:
        - Uses "sounds good" for agreement
        - Prefers questions over statements
        - Often adds "if that works for you" for politeness
        
        Topics they discuss frequently:
        - Family (wife Sarah, kids Emma and Jake)
        - Work (software engineer at TechCorp)
        - Hobbies (hiking, photography)
      `,
      use_rag: true  // Enable retrieval for this doc
    },
    {
      name: "medical_context",
      content: `
        User has ALS (diagnosed 2023)
        Current care team at Mayo Clinic
        Medications: Riluzole, Nuedexta
        Prefers to keep medical discussions private
      `,
      use_rag: true
    }
  ]
};
```

---

## Frontend Implementation

### Project Structure

```
app/
├── layout.tsx
├── page.tsx                      # Landing
├── (auth)/
│   └── ...
├── (app)/
│   ├── layout.tsx
│   ├── onboarding/
│   │   ├── page.tsx              # Consent + setup wizard
│   │   └── voice-setup/
│   │       └── page.tsx          # Voice sample recording
│   ├── conversation/
│   │   └── page.tsx              # Main co-pilot interface
│   ├── history/
│   │   └── page.tsx
│   └── settings/
│       └── page.tsx
├── api/
│   ├── tools/
│   │   ├── web-search/
│   │   │   └── route.ts          # Server tool webhook
│   │   └── restaurants/
│   │       └── route.ts          # Server tool webhook
│   └── elevenlabs/
│       └── signed-url/
│           └── route.ts          # Generate signed URL for auth
└── components/
    ├── conversation/
    │   ├── conversation-provider.tsx
    │   ├── transcript-panel.tsx
    │   ├── smart-replies.tsx
    │   ├── custom-input.tsx
    │   └── research-panel.tsx
    └── ...
```

### Core Conversation Component

```tsx
// app/(app)/conversation/page.tsx
"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { useConversation } from "@11labs/react";
import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { TranscriptPanel } from "@/components/conversation/transcript-panel";
import { SmartReplies } from "@/components/conversation/smart-replies";
import { CustomInput } from "@/components/conversation/custom-input";
import { ResearchPanel } from "@/components/conversation/research-panel";

interface SmartReply {
  id: string;
  text: string;
  category: string;
}

interface TranscriptEntry {
  role: "user" | "agent" | "other";
  text: string;
  timestamp: number;
}

export default function ConversationPage() {
  const { user } = useUser();
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [smartReplies, setSmartReplies] = useState<SmartReply[]>([]);
  const [researchQuery, setResearchQuery] = useState<string | null>(null);
  const [isResearchOpen, setIsResearchOpen] = useState(false);
  
  // Convex queries
  const dbUser = useQuery(api.users.getUser, { authId: user?.id ?? "" });
  const saveTranscript = useMutation(api.conversations.saveTranscript);
  const recordReplySelection = useMutation(api.analytics.recordReplySelection);
  
  // ElevenLabs Conversation Hook
  const conversation = useConversation({
    onConnect: () => {
      console.log("Connected to ElevenLabs agent");
    },
    onDisconnect: () => {
      console.log("Disconnected from ElevenLabs agent");
    },
    onMessage: (message) => {
      // Handle different message types
      if (message.type === "user_transcript") {
        // This is what the OTHER person said (captured by mic)
        setTranscript(prev => [...prev, {
          role: "other",
          text: message.text,
          timestamp: Date.now()
        }]);
      } else if (message.type === "agent_response") {
        // This is what the agent is saying (user's voice)
        setTranscript(prev => [...prev, {
          role: "agent", 
          text: message.text,
          timestamp: Date.now()
        }]);
      }
    },
    onError: (error) => {
      console.error("Conversation error:", error);
    },
    
    // Client tools - executed locally
    clientTools: {
      // Smart Replies Generator
      generateSmartReplies: async ({ options, context_summary }) => {
        console.log("Agent generated smart replies:", options);
        setSmartReplies(options);
        return { success: true };
      },
      
      // Research Request Handler
      requestResearch: async ({ query, context }) => {
        console.log("Research requested:", query);
        setResearchQuery(query);
        setIsResearchOpen(true);
        
        // This will wait for user to complete research
        // Return results when research panel provides them
        return new Promise((resolve) => {
          // Store resolve function to call when research completes
          window.__researchResolve = resolve;
        });
      },
    },
  });

  // Start conversation with user's cloned voice
  const startConversation = async () => {
    if (!dbUser?.elevenLabsVoiceId) {
      alert("Please complete voice setup first");
      return;
    }
    
    await conversation.startSession({
      agentId: process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID!,
      
      // Override voice with user's cloned voice
      overrides: {
        tts: {
          voice_id: dbUser.elevenLabsVoiceId,
        },
      },
      
      // Inject user-specific context
      dynamicVariables: {
        user_name: dbUser.name || "Friend",
        communication_style: dbUser.communicationStyle || "warm and conversational",
        user_memories: dbUser.memories?.join(". ") || "No specific memories yet",
      },
    });
  };

  // Handle smart reply selection
  const handleSelectReply = async (reply: SmartReply) => {
    // Record selection for learning
    await recordReplySelection({
      userId: dbUser!._id,
      selectedText: reply.text,
      category: reply.category,
      allOptions: smartReplies,
    });
    
    // Send as text message - agent will speak it
    await conversation.sendTextMessage(reply.text);
    
    // Clear replies
    setSmartReplies([]);
  };

  // Handle custom text input
  const handleCustomInput = async (text: string) => {
    await conversation.sendTextMessage(text);
    setSmartReplies([]);
  };

  // Handle research completion
  const handleResearchComplete = (results: string) => {
    setIsResearchOpen(false);
    setResearchQuery(null);
    
    // Resolve the promise from requestResearch tool
    if (window.__researchResolve) {
      window.__researchResolve({ results });
      delete window.__researchResolve;
    }
  };

  // End conversation
  const endConversation = async () => {
    await conversation.endSession();
    
    // Save transcript to Convex
    if (transcript.length > 0) {
      await saveTranscript({
        userId: dbUser!._id,
        entries: transcript,
      });
    }
    
    setTranscript([]);
    setSmartReplies([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">FreeSpeech</h1>
        <div className="flex items-center gap-4">
          <div className={`w-3 h-3 rounded-full ${
            conversation.status === "connected" ? "bg-green-500" : "bg-gray-300"
          }`} />
          <span className="text-sm text-gray-600">
            {conversation.status === "connected" ? "Connected" : "Disconnected"}
          </span>
          {conversation.status === "connected" && (
            <button
              onClick={endConversation}
              className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm"
            >
              End
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 max-w-4xl mx-auto w-full">
        {conversation.status !== "connected" ? (
          // Start Screen
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Ready to Talk</h2>
              <p className="text-gray-600">
                Start a conversation and I'll help you communicate
              </p>
            </div>
            
            <button
              onClick={startConversation}
              disabled={!dbUser?.elevenLabsVoiceId}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl text-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {dbUser?.elevenLabsVoiceId 
                ? "Start Conversation" 
                : "Complete Voice Setup First"}
            </button>
            
            {!dbUser?.elevenLabsVoiceId && (
              <a 
                href="/onboarding/voice-setup" 
                className="mt-4 text-blue-600 hover:underline"
              >
                Set up your voice →
              </a>
            )}
          </div>
        ) : (
          // Active Conversation
          <div className="flex-1 flex flex-col">
            {/* Transcript */}
            <TranscriptPanel 
              entries={transcript}
              isSpeaking={conversation.isSpeaking}
              className="flex-1 mb-4"
            />
            
            {/* Speaking Indicator */}
            {conversation.isSpeaking && (
              <div className="flex items-center gap-2 mb-4 text-blue-600">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:0.1s]" />
                  <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                </div>
                <span className="text-sm">Speaking...</span>
              </div>
            )}
            
            {/* Smart Replies */}
            <SmartReplies
              options={smartReplies}
              onSelect={handleSelectReply}
              onRegenerate={() => {
                // Ask agent to regenerate
                conversation.sendTextMessage("Please give me different reply options");
              }}
              className="mb-4"
            />
            
            {/* Research Panel */}
            {isResearchOpen && (
              <ResearchPanel
                query={researchQuery!}
                onComplete={handleResearchComplete}
                onClose={() => setIsResearchOpen(false)}
                className="mb-4"
              />
            )}
            
            {/* Custom Input */}
            <CustomInput
              onSubmit={handleCustomInput}
              onResearchTrigger={() => {
                conversation.sendTextMessage("I need to research something");
              }}
              placeholder="Type something to say, or tap a quick reply above..."
            />
          </div>
        )}
      </main>
    </div>
  );
}

// Type declaration for research resolve
declare global {
  interface Window {
    __researchResolve?: (result: { results: string }) => void;
  }
}
```

### Smart Replies Component

```tsx
// components/conversation/smart-replies.tsx
"use client";

import { RefreshCw } from "lucide-react";

interface SmartReply {
  id: string;
  text: string;
  category: string;
}

interface SmartRepliesProps {
  options: SmartReply[];
  onSelect: (reply: SmartReply) => void;
  onRegenerate: () => void;
  className?: string;
}

const categoryColors: Record<string, string> = {
  affirmative: "bg-green-50 border-green-200 hover:bg-green-100",
  question: "bg-blue-50 border-blue-200 hover:bg-blue-100",
  clarification: "bg-yellow-50 border-yellow-200 hover:bg-yellow-100",
  emotional: "bg-pink-50 border-pink-200 hover:bg-pink-100",
  informational: "bg-purple-50 border-purple-200 hover:bg-purple-100",
};

export function SmartReplies({ 
  options, 
  onSelect, 
  onRegenerate,
  className 
}: SmartRepliesProps) {
  if (options.length === 0) {
    return (
      <div className={`text-center text-gray-500 py-4 ${className}`}>
        <p className="text-sm">Waiting for conversation...</p>
        <p className="text-xs mt-1">Reply options will appear when someone speaks</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">Quick Replies</span>
        <button
          onClick={onRegenerate}
          className="p-1.5 rounded hover:bg-gray-100 text-gray-500"
          title="Get different options"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
      
      <div className="grid gap-2">
        {options.map((reply, index) => (
          <button
            key={reply.id}
            onClick={() => onSelect(reply)}
            className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
              categoryColors[reply.category] || "bg-gray-50 border-gray-200 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-lg">{reply.text}</span>
              <kbd className="ml-2 px-2 py-0.5 text-xs bg-white rounded border">
                {index + 1}
              </kbd>
            </div>
          </button>
        ))}
      </div>
      
      <p className="text-xs text-gray-400 mt-2 text-center">
        Press 1, 2, or 3 to quick-select • Type below for custom response
      </p>
    </div>
  );
}
```

### Research Panel Component

```tsx
// components/conversation/research-panel.tsx
"use client";

import { useState } from "react";
import { Search, Loader2, X, ExternalLink } from "lucide-react";

interface ResearchPanelProps {
  query: string;
  onComplete: (results: string) => void;
  onClose: () => void;
  className?: string;
}

interface SearchResult {
  title: string;
  snippet: string;
  url: string;
}

export function ResearchPanel({ 
  query, 
  onComplete, 
  onClose,
  className 
}: ResearchPanelProps) {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResults, setSelectedResults] = useState<Set<number>>(new Set());

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/tools/web-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, num_results: 5 }),
      });
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseResults = () => {
    const selected = results.filter((_, i) => selectedResults.has(i));
    const summary = selected
      .map(r => `${r.title}: ${r.snippet}`)
      .join("\n\n");
    onComplete(summary || "No relevant results found");
  };

  // Auto-search on mount
  useState(() => {
    handleSearch();
  });

  return (
    <div className={`bg-white rounded-xl border shadow-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5 text-blue-600" />
          <span className="font-medium">Research: {query}</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
          <X className="w-5 h-5" />
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">Searching...</span>
        </div>
      ) : (
        <>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {results.map((result, index) => (
              <label
                key={index}
                className={`block p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedResults.has(index) 
                    ? "bg-blue-50 border-blue-300" 
                    : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={selectedResults.has(index)}
                    onChange={(e) => {
                      const newSet = new Set(selectedResults);
                      if (e.target.checked) {
                        newSet.add(index);
                      } else {
                        newSet.delete(index);
                      }
                      setSelectedResults(newSet);
                    }}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-sm flex items-center gap-1">
                      {result.title}
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{result.snippet}</p>
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={handleUseResults}
              disabled={selectedResults.size === 0}
              className="flex-1 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              Use Selected ({selectedResults.size})
            </button>
            <button
              onClick={() => onComplete("I couldn't find what I was looking for")}
              className="px-4 py-2 border rounded-lg"
            >
              Skip
            </button>
          </div>
        </>
      )}
    </div>
  );
}
```

### Custom Input Component

```tsx
// components/conversation/custom-input.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Search, Keyboard } from "lucide-react";

interface CustomInputProps {
  onSubmit: (text: string) => void;
  onResearchTrigger: () => void;
  placeholder?: string;
}

export function CustomInput({ 
  onSubmit, 
  onResearchTrigger,
  placeholder 
}: CustomInputProps) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText("");
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Enter to submit (without shift)
      if (e.key === "Enter" && !e.shiftKey && document.activeElement === inputRef.current) {
        e.preventDefault();
        handleSubmit();
      }
      
      // Cmd/Ctrl + K for research
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onResearchTrigger();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [text]);

  return (
    <div className="bg-white rounded-xl border shadow-sm">
      <div className="flex items-end gap-2 p-3">
        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className="flex-1 resize-none border-0 focus:ring-0 text-lg p-2"
        />
        <div className="flex flex-col gap-2">
          <button
            onClick={onResearchTrigger}
            className="p-3 rounded-lg border hover:bg-gray-50"
            title="Research (⌘K)"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={handleSubmit}
            disabled={!text.trim()}
            className="p-3 rounded-lg bg-blue-600 text-white disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="px-4 pb-2 flex items-center gap-4 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <Keyboard className="w-3 h-3" /> Enter to send
        </span>
        <span>⌘K to research</span>
      </div>
    </div>
  );
}
```

---

## Server Tools (API Routes)

### Web Search Tool

```typescript
// app/api/tools/web-search/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { query, num_results = 5 } = await request.json();

  // Use Tavily, Serper, or similar search API
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.TAVILY_API_KEY}`,
    },
    body: JSON.stringify({
      query,
      search_depth: "basic",
      max_results: num_results,
      include_answer: true,
    }),
  });

  const data = await response.json();

  return NextResponse.json({
    results: data.results?.map((r: any) => ({
      title: r.title,
      snippet: r.content,
      url: r.url,
    })) || [],
    answer: data.answer,
  });
}
```

### Restaurant Search Tool

```typescript
// app/api/tools/restaurants/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { cuisine, location, price_range } = await request.json();

  // Use Google Places, Yelp, or similar API
  const searchQuery = [cuisine, "restaurant", location].filter(Boolean).join(" ");
  
  // Example using a places API
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(searchQuery)}&key=${process.env.GOOGLE_PLACES_API_KEY}`
  );

  const data = await response.json();

  const restaurants = data.results?.slice(0, 5).map((place: any) => ({
    name: place.name,
    address: place.formatted_address,
    rating: place.rating,
    price_level: "$".repeat(place.price_level || 2),
    open_now: place.opening_hours?.open_now,
  })) || [];

  return NextResponse.json({
    restaurants,
    summary: restaurants.length > 0
      ? `Found ${restaurants.length} restaurants: ${restaurants.map((r: any) => `${r.name} (${r.rating}★)`).join(", ")}`
      : "No restaurants found matching your criteria",
  });
}
```

---

## Convex Schema (Simplified)

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    authId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    
    // Voice
    elevenLabsVoiceId: v.optional(v.string()),
    voiceCreatedAt: v.optional(v.number()),
    
    // Personalization
    communicationStyle: v.optional(v.string()),
    memories: v.optional(v.array(v.string())),
    
    // Settings
    preferences: v.optional(v.object({
      speechRate: v.optional(v.number()),
      autoSpeak: v.optional(v.boolean()),
    })),
    
    consentGivenAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_authId", ["authId"]),

  voiceSamples: defineTable({
    userId: v.id("users"),
    storageId: v.id("_storage"),
    filename: v.string(),
    durationSeconds: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"]),

  conversationLogs: defineTable({
    userId: v.id("users"),
    elevenLabsConversationId: v.optional(v.string()),
    entries: v.array(v.object({
      role: v.string(),
      text: v.string(),
      timestamp: v.number(),
    })),
    startedAt: v.number(),
    endedAt: v.optional(v.number()),
  })
    .index("by_userId", ["userId"]),

  replySelections: defineTable({
    userId: v.id("users"),
    selectedText: v.string(),
    category: v.string(),
    allOptions: v.array(v.object({
      id: v.string(),
      text: v.string(),
      category: v.string(),
    })),
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"]),
});
```

---

## Voice Cloning Flow

The voice cloning still uses ElevenLabs API separately, then the `voice_id` is used as an override in the agent:

```typescript
// convex/voice.ts
export const createVoiceClone = action({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    // 1. Get voice samples
    const samples = await ctx.runQuery(internal.voice.getUserSamples, {
      userId: args.userId,
    });

    // 2. Prepare FormData with audio files
    const formData = new FormData();
    formData.append("name", `FreeSpeech_${args.userId}`);
    formData.append("description", "Voice clone for FreeSpeech app");

    for (const sample of samples) {
      const url = await ctx.storage.getUrl(sample.storageId);
      if (url) {
        const response = await fetch(url);
        const blob = await response.blob();
        formData.append("files", blob, sample.filename);
      }
    }

    // 3. Call ElevenLabs voice cloning API
    const response = await fetch("https://api.elevenlabs.io/v1/voices/add", {
      method: "POST",
      headers: {
        "xi-api-key": process.env.ELEVENLABS_API_KEY!,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Voice cloning failed: ${await response.text()}`);
    }

    const { voice_id } = await response.json();

    // 4. Save to user record
    await ctx.runMutation(internal.users.setVoiceId, {
      userId: args.userId,
      voiceId: voice_id,
    });

    return { voiceId: voice_id };
  },
});
```

---

## Environment Variables

```bash
# .env.local

# Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...

# Convex
NEXT_PUBLIC_CONVEX_URL=https://...convex.cloud

# ElevenLabs
ELEVENLABS_API_KEY=xi_...
NEXT_PUBLIC_ELEVENLABS_AGENT_ID=agent_...  # Created in ElevenLabs dashboard

# Search (for server tools)
TAVILY_API_KEY=tvly-...
GOOGLE_PLACES_API_KEY=...
```

---

## Implementation Roadmap (Updated)

### Phase 1: Hackathon MVP (8-10 hours)

| Priority | Task | Time |
|----------|------|------|
| 1 | Create ElevenLabs Agent in dashboard | 0.5h |
| 2 | Configure system prompt, tools, dynamic variables | 1h |
| 3 | Set up Next.js + Convex + Clerk scaffolding | 1h |
| 4 | Implement main conversation page with useConversation | 2h |
| 5 | Build SmartReplies component | 1h |
| 6 | Build CustomInput component | 0.5h |
| 7 | Voice sample upload UI (use premade voice for demo) | 1h |
| 8 | Basic styling + mobile responsive | 1h |

**Demo:** Start conversation → Hear other person → See smart replies → Tap to speak

### Phase 2: Full Voice Cloning (4-6 hours)

| Task | Time |
|------|------|
| Voice sample recording flow | 2h |
| ElevenLabs voice cloning integration | 1.5h |
| Override agent voice per-user | 0.5h |
| Settings page | 1h |

### Phase 3: Research & Memory (4-6 hours)

| Task | Time |
|------|------|
| Server tools (web search, restaurants) | 2h |
| Research panel UI | 1.5h |
| Conversation history storage | 1h |
| Memory/pattern learning | 1.5h |

### Phase 4: Polish & Production

- Error handling & edge cases
- Accessibility improvements  
- Rate limiting
- Analytics dashboard
- Mobile PWA

---

## Key Differences from Custom Stack

| Feature | Custom Stack | ElevenLabs 2.0 |
|---------|-------------|----------------|
| STT | Deepgram WebSocket | Built into agent |
| Turn-taking | Custom VAD logic | State-of-the-art model |
| LLM | Separate Claude calls | Orchestrated by agent |
| TTS | Separate ElevenLabs calls | Integrated with agent |
| Tool calls | Manual implementation | Native client/server tools |
| Multimodal | Build from scratch | Toggle in settings |
| Language detection | Manual | Built-in |
| **Total complexity** | High | Much simpler |

---

## Summary

ElevenLabs Conversational AI 2.0 transforms FreeSpeech from a complex multi-service orchestration project into a much simpler integration:

1. **One platform** handles ASR, LLM, TTS, and turn-taking
2. **React SDK** provides `useConversation()` hook with all the state management
3. **Client tools** let the agent trigger UI updates (smart replies)
4. **Server tools** handle research/search via webhooks
5. **Dynamic variables** inject user context per-conversation
6. **Voice override** lets each user speak with their cloned voice

The core hackathon demo can be built in **8-10 hours** instead of 15-20, with better real-time performance thanks to ElevenLabs' optimized infrastructure.
