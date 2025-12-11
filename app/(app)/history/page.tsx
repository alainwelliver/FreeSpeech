"use client";

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Conversation History</h1>
        <div className="bg-white rounded-xl border p-8 text-center text-gray-500">
          <p>No conversations yet</p>
          <p className="text-sm mt-2">
            Your past conversations will appear here
          </p>
        </div>
      </div>
    </div>
  );
}
