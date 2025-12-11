"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useUser();
  const [consent, setConsent] = useState(false);
  const [communicationStyle, setCommunicationStyle] = useState("");

  const createUser = useMutation(api.users.createUser);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!consent || !user) return;

    await createUser({
      authId: user.id,
      email: user.primaryEmailAddress?.emailAddress,
      name: user.fullName || undefined,
      communicationStyle: communicationStyle || "warm and conversational",
    });

    router.push("/onboarding/voice-setup");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to FreeSpeech</h1>
        <p className="text-gray-600 mb-8">
          Let's set up your account to get started
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Consent */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h2 className="font-semibold mb-2">Data & Privacy Consent</h2>
            <p className="text-sm text-gray-700 mb-4">
              FreeSpeech will record your voice samples to create a personalized
              voice clone. Your voice data and conversations will be stored
              securely and only used to improve your experience.
            </p>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1"
              />
              <span className="text-sm">
                I consent to voice recording and understand how my data will be
                used
              </span>
            </label>
          </div>

          {/* Communication Style */}
          <div>
            <label className="block font-medium mb-2">
              Communication Style (Optional)
            </label>
            <p className="text-sm text-gray-600 mb-3">
              How would you like your AI co-pilot to generate replies?
            </p>
            <select
              value={communicationStyle}
              onChange={(e) => setCommunicationStyle(e.target.value)}
              className="w-full p-3 border rounded-lg"
            >
              <option value="">Select a style...</option>
              <option value="warm and conversational">
                Warm & Conversational
              </option>
              <option value="professional">Professional</option>
              <option value="casual and friendly">Casual & Friendly</option>
              <option value="direct and concise">Direct & Concise</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={!consent}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
          >
            Continue to Voice Setup
          </button>
        </form>
      </div>
    </div>
  );
}
