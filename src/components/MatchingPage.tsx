import { Heart, Loader2, Sparkles } from 'lucide-react';

export default function MatchingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md mx-auto">
        <div className="relative mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full shadow-2xl animate-pulse">
            <Heart className="w-16 h-16 text-white fill-white animate-ping-slow" />
          </div>
          <Sparkles className="absolute top-0 right-1/4 w-6 h-6 text-pink-500 animate-bounce" />
          <Sparkles className="absolute bottom-0 left-1/4 w-6 h-6 text-rose-500 animate-bounce delay-150" />
        </div>

        <h2 className="text-4xl font-bold text-gray-800 mb-4">Finding Your Match</h2>

        <div className="flex items-center justify-center gap-2 text-gray-600 mb-8">
          <Loader2 className="w-5 h-5 animate-spin" />
          <p className="text-lg">Analyzing compatibility...</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-gray-700">
            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
            <span>Scanning profiles</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700 delay-75">
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse delay-75"></div>
            <span>Matching interests</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700 delay-150">
            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse delay-150"></div>
            <span>Calculating compatibility</span>
          </div>
        </div>
      </div>
    </div>
  );
}
