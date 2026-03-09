import { Heart, Sparkles } from 'lucide-react';

interface HomePageProps {
  onStartMatching: () => void;
}

export default function HomePage({ onStartMatching }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8 animate-float">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full shadow-lg mb-4">
            <Heart className="w-12 h-12 text-white fill-white" />
          </div>
        </div>

        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
          AlphaDate
        </h1>

        <p className="text-xl text-gray-600 mb-2 flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-pink-500" />
          Find your date alphas
          <Sparkles className="w-5 h-5 text-pink-500" />
        </p>

        <p className="text-lg text-gray-500 mb-12 max-w-md mx-auto">
          Discover meaningful connections with our smart matching algorithm.
          Your perfect match is just a click away.
        </p>

        <button
          onClick={onStartMatching}
          className="group relative px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Start Matching
            <Heart className="w-5 h-5 group-hover:fill-white transition-all duration-300" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-1">100%</div>
            <div className="text-sm text-gray-600">Compatibility</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-1">Smart</div>
            <div className="text-sm text-gray-600">Algorithm</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-1">Fast</div>
            <div className="text-sm text-gray-600">Matching</div>
          </div>
        </div>
      </div>
    </div>
  );
}
