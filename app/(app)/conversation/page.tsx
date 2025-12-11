"use client";

import { useCallback, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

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
  const [isConnected, setIsConnected] = useState(false);

  // Convex queries
  const dbUser = useQuery(api.users.getUser, { authId: user?.id ?? "" });

  const startConversation = async () => {
    // TODO: Implement ElevenLabs conversation start
    setIsConnected(true);
  };

  const endConversation = async () => {
    // TODO: Implement ElevenLabs conversation end
    setIsConnected(false);
    setTranscript([]);
    setSmartReplies([]);
  };

  const handleSelectReply = async (reply: SmartReply) => {
    // TODO: Send text message to ElevenLabs
    console.log("Selected reply:", reply.text);
    setSmartReplies([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">FreeSpeech</h1>
        <div className="flex items-center gap-4">
          <div
            className={`w-3 h-3 rounded-full ${
              isConnected ? "bg-green-500" : "bg-gray-300"
            }`}
          />
          <span className="text-sm text-gray-600">
            {isConnected ? "Connected" : "Disconnected"}
          </span>
          {isConnected && (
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
        {!isConnected ? (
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
            <div className="flex-1 bg-white rounded-xl border p-4 mb-4 overflow-y-auto">
              {transcript.length === 0 ? (
                <div className="h-full flex items-center justify-center text-gray-400">
                  <p>Conversation will appear here...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {transcript.map((entry, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        entry.role === "agent" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg px-4 py-2 ${
                          entry.role === "agent"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p>{entry.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Smart Replies Placeholder */}
            <div className="mb-4">
              {smartReplies.length > 0 ? (
                <div className="grid gap-2">
                  {smartReplies.map((reply, index) => (
                    <button
                      key={reply.id}
                      onClick={() => handleSelectReply(reply)}
                      className="w-full p-4 text-left rounded-xl border-2 bg-blue-50 border-blue-200 hover:bg-blue-100"
                    >
                      {reply.text}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-4">
                  <p className="text-sm">Waiting for conversation...</p>
                </div>
              )}
            </div>

            {/* Custom Input Placeholder */}
            <div className="bg-white rounded-xl border shadow-sm p-3">
              <textarea
                placeholder="Type something to say, or tap a quick reply above..."
                rows={2}
                className="w-full resize-none border-0 focus:ring-0 text-lg p-2"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
