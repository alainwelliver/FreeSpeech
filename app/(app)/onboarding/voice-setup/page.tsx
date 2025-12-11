"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function VoiceSetupPage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedSamples, setRecordedSamples] = useState<number>(0);

  const handleStartRecording = () => {
    setIsRecording(true);
    // TODO: Implement voice recording
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setRecordedSamples((prev) => prev + 1);
    // TODO: Save recording
  };

  const handleSkip = () => {
    router.push("/conversation");
  };

  const handleComplete = async () => {
    // TODO: Create voice clone
    router.push("/conversation");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Voice Setup</h1>
        <p className="text-gray-600 mb-8">
          Record a few voice samples to create your personalized voice clone
        </p>

        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">Progress</span>
              <span className="text-gray-600">
                {recordedSamples} / 3 samples
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${(recordedSamples / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Recording Interface */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            {isRecording ? (
              <div className="space-y-4">
                <div className="w-20 h-20 mx-auto bg-red-500 rounded-full animate-pulse" />
                <p className="text-lg font-medium">Recording...</p>
                <button
                  onClick={handleStopRecording}
                  className="px-6 py-2 bg-gray-800 text-white rounded-lg"
                >
                  Stop Recording
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                </div>
                <p className="text-lg font-medium">
                  {recordedSamples === 0
                    ? "Click to record your first sample"
                    : `Sample ${recordedSamples + 1} of 3`}
                </p>
                <button
                  onClick={handleStartRecording}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Start Recording
                </button>
              </div>
            )}
          </div>

          {/* Sample Prompts */}
          {recordedSamples < 3 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium mb-2">Read this sentence:</p>
              <p className="text-lg">
                {recordedSamples === 0 &&
                  "The quick brown fox jumps over the lazy dog."}
                {recordedSamples === 1 &&
                  "I love spending time with my family and friends."}
                {recordedSamples === 2 &&
                  "Technology helps us communicate and connect with others."}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleSkip}
              className="flex-1 py-3 border rounded-lg hover:bg-gray-50"
            >
              Skip for Now
            </button>
            {recordedSamples >= 3 && (
              <button
                onClick={handleComplete}
                className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create Voice Clone
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
