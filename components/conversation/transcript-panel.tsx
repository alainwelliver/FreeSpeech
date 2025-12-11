"use client";

interface TranscriptEntry {
  role: "user" | "agent" | "other";
  text: string;
  timestamp: number;
}

interface TranscriptPanelProps {
  entries: TranscriptEntry[];
  isSpeaking?: boolean;
  className?: string;
}

export function TranscriptPanel({
  entries,
  isSpeaking,
  className,
}: TranscriptPanelProps) {
  return (
    <div className={`bg-white rounded-xl border p-4 overflow-y-auto ${className}`}>
      {entries.length === 0 ? (
        <div className="h-full flex items-center justify-center text-gray-400">
          <p>Conversation will appear here...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, i) => (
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
                    : entry.role === "other"
                    ? "bg-gray-100 text-gray-900"
                    : "bg-green-100 text-gray-900"
                }`}
              >
                <p className="text-xs opacity-70 mb-1">
                  {entry.role === "agent"
                    ? "You"
                    : entry.role === "other"
                    ? "Other person"
                    : "User"}
                </p>
                <p>{entry.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
