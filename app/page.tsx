import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">FreeSpeech</h1>
        <div>
          <SignedOut>
            <Link
              href="/sign-in"
              className="px-4 py-2 text-blue-600 hover:text-blue-700"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Get Started
            </Link>
          </SignedOut>
          <SignedIn>
            <div className="flex items-center gap-4">
              <Link
                href="/conversation"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Open App
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>
        </div>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Your Voice, Amplified by AI
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Real-time conversational co-pilot that helps you communicate
            naturally, using your own cloned voice.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🎤</div>
              <h3 className="text-xl font-semibold mb-2">Listen & Understand</h3>
              <p className="text-gray-600">
                Captures what others say in real-time
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-2">Smart Suggestions</h3>
              <p className="text-gray-600">
                Generates contextual reply options instantly
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🗣️</div>
              <h3 className="text-xl font-semibold mb-2">Your Cloned Voice</h3>
              <p className="text-gray-600">
                Speaks responses in your own voice
              </p>
            </div>
          </div>

          <SignedOut>
            <Link
              href="/sign-up"
              className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Start Free Trial
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              href="/conversation"
              className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Launch App
            </Link>
          </SignedIn>
        </div>
      </main>
    </div>
  );
}
