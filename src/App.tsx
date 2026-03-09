import { useState } from 'react';
import HomePage from './components/HomePage';
import ProfilePage from './components/ProfilePage';
import MatchingPage from './components/MatchingPage';
import ResultsPage from './components/ResultsPage';
import { UserProfile, MatchResult, Page } from './types';
import { findMatch } from './services/matchService';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleStartMatching = () => {
    setCurrentPage('profile');
    setError('');
  };

  const handleFindMatch = async (profile: UserProfile) => {
    setCurrentPage('matching');
    setError('');

    try {
      const result = await findMatch(profile);
      setMatchResult(result);
      setTimeout(() => {
        setCurrentPage('result');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to find match');
      setCurrentPage('profile');
    }
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setMatchResult(null);
    setError('');
  };

  const handleBackToProfile = () => {
    setCurrentPage('profile');
    setError('');
  };

  return (
    <>
      {currentPage === 'home' && <HomePage onStartMatching={handleStartMatching} />}

      {currentPage === 'profile' && (
        <ProfilePage onFindMatch={handleFindMatch} onBack={handleBackToHome} />
      )}

      {currentPage === 'matching' && <MatchingPage />}

      {currentPage === 'result' && matchResult && (
        <ResultsPage match={matchResult} onHome={handleBackToHome} />
      )}

      {error && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg">
          {error}
        </div>
      )}
    </>
  );
}

export default App;
