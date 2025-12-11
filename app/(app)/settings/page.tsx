"use client";

import { UserButton } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        <div className="space-y-4">
          {/* Account */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-semibold mb-4">Account</h2>
            <div className="flex items-center gap-4">
              <UserButton afterSignOutUrl="/" />
              <p className="text-sm text-gray-600">
                Manage your account settings
              </p>
            </div>
          </div>

          {/* Voice */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-semibold mb-4">Voice Settings</h2>
            <p className="text-sm text-gray-600 mb-4">
              Manage your cloned voice and voice preferences
            </p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Re-record Voice
            </button>
          </div>

          {/* Communication Style */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-semibold mb-4">
              Communication Preferences
            </h2>
            <label className="block mb-2 text-sm font-medium">
              Communication Style
            </label>
            <select className="w-full p-3 border rounded-lg">
              <option value="warm and conversational">
                Warm & Conversational
              </option>
              <option value="professional">Professional</option>
              <option value="casual and friendly">Casual & Friendly</option>
              <option value="direct and concise">Direct & Concise</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
