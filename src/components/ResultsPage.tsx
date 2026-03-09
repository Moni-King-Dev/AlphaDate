import { useState } from 'react';
import { Heart, MapPin, Sparkles, Home, X, MessageCircle } from 'lucide-react';
import { MatchResult } from '../types';

interface ResultsPageProps {
  match: MatchResult;
  onHome: () => void;
}

export default function ResultsPage({ match, onHome }: ResultsPageProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isPassed, setIsPassed] = useState(false);
  const [cardPosition, setCardPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handleLike = () => {
    setIsLiked(true);
    setCardPosition({ x: 1000, y: -200 });
  };

  const handlePass = () => {
    setIsPassed(true);
    setCardPosition({ x: -1000, y: -200 });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-600';
    if (score >= 60) return 'from-blue-500 to-cyan-600';
    if (score >= 40) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-pink-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Perfect Match!';
    if (score >= 80) return 'Excellent Match!';
    if (score >= 70) return 'Great Match!';
    if (score >= 60) return 'Good Match';
    return 'Potential Match';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <button
          onClick={onHome}
          className="mb-6 text-rose-600 hover:text-rose-700 font-medium flex items-center gap-2 transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full shadow-lg mb-4">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">We Found Your Match!</h2>
          <p className="text-gray-600">Swipe right to like, left to pass</p>
        </div>

        <div className="relative h-[600px] mb-8">
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              isLiked || isPassed ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {isLiked && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center animate-scale-in">
                  <Heart className="w-24 h-24 text-rose-500 fill-rose-500 mb-4 mx-auto animate-bounce" />
                  <h3 className="text-3xl font-bold text-rose-600 mb-2">It's a Match!</h3>
                  <p className="text-gray-600">Great choice! This could be the start of something special.</p>
                </div>
              </div>
            )}
            {isPassed && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center animate-scale-in">
                  <X className="w-24 h-24 text-gray-400 mb-4 mx-auto" />
                  <h3 className="text-3xl font-bold text-gray-600 mb-2">Maybe Next Time</h3>
                  <p className="text-gray-600">Don't worry, there are plenty more matches out there!</p>
                </div>
              </div>
            )}
          </div>

          <div
            className={`absolute inset-0 transition-all duration-500 ${
              isLiked || isPassed ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
            }`}
            style={{
              transform: `translate(${cardPosition.x}px, ${cardPosition.y}px) rotate(${cardPosition.x / 20}deg)`,
            }}
          >
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden h-full flex flex-col">
              <div className="relative h-80 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                {match.user.profile_picture ? (
                  <img
                    src={match.user.profile_picture}
                    alt={match.user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <Heart className="w-24 h-24 text-gray-400" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <div
                    className={`px-4 py-2 bg-gradient-to-r ${getScoreColor(
                      match.compatibilityScore
                    )} rounded-full shadow-lg flex items-center gap-2`}
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span className="text-white font-bold">{match.compatibilityScore}%</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto">
                <div className="mb-4">
                  <h3 className="text-3xl font-bold text-gray-800 mb-1">{match.user.name}</h3>
                  <p className="text-xl text-gray-600">{match.user.age} years old</p>
                </div>

                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>{match.user.location}</span>
                </div>

                <div className="mb-4">
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${getScoreColor(
                      match.compatibilityScore
                    )} rounded-full text-white font-semibold text-sm shadow-lg`}
                  >
                    <Sparkles className="w-4 h-4" />
                    {getScoreLabel(match.compatibilityScore)}
                  </div>
                </div>

                {match.user.bio && (
                  <p className="text-gray-700 mb-4 leading-relaxed">{match.user.bio}</p>
                )}

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {match.user.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1.5 bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 rounded-full text-sm font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!isLiked && !isPassed && (
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={handlePass}
              className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:bg-gray-50 transform hover:scale-110 transition-all duration-300 border-2 border-gray-200"
              aria-label="Pass"
            >
              <X className="w-8 h-8 text-gray-500" />
            </button>

            <button
              onClick={handleLike}
              className="w-20 h-20 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 shadow-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300"
              aria-label="Like"
            >
              <Heart className="w-10 h-10 text-white fill-white" />
            </button>

            <button
              className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:bg-gray-50 transform hover:scale-110 transition-all duration-300 border-2 border-gray-200"
              aria-label="Message"
            >
              <MessageCircle className="w-8 h-8 text-blue-500" />
            </button>
          </div>
        )}

        {(isLiked || isPassed) && (
          <button
            onClick={onHome}
            className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Find Another Match
          </button>
        )}
      </div>
    </div>
  );
}
