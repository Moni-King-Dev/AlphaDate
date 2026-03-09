import { useState } from 'react';
import { Heart, User, MapPin, Tag, Upload, ArrowRight } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfilePageProps {
  onFindMatch: (profile: UserProfile) => void;
  onBack: () => void;
}

export default function ProfilePage({ onFindMatch, onBack }: ProfilePageProps) {
  const [formData, setFormData] = useState<UserProfile>({
    name: '',
    age: 25,
    gender: 'male',
    location: '',
    interests: [],
    profile_picture: '',
    bio: '',
  });

  const [interestsInput, setInterestsInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (formData.age < 18 || formData.age > 100) {
      newErrors.age = 'Age must be between 18 and 100';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (formData.interests.length === 0) {
      newErrors.interests = 'Please add at least one interest';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onFindMatch(formData);
    }
  };

  const handleInterestsKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const interest = interestsInput.trim().toLowerCase();
      if (interest && !formData.interests.includes(interest)) {
        setFormData({
          ...formData,
          interests: [...formData.interests, interest],
        });
        setInterestsInput('');
        setErrors({ ...errors, interests: '' });
      }
    }
  };

  const removeInterest = (interest: string) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter((i) => i !== interest),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 text-rose-600 hover:text-rose-700 font-medium flex items-center gap-2 transition-colors"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full shadow-lg mb-4">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Your Profile</h2>
            <p className="text-gray-600">Tell us about yourself to find your perfect match</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-rose-500" />
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${
                  errors.name ? 'border-red-300' : 'border-gray-200'
                } focus:border-rose-500 focus:outline-none transition-colors`}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.age ? 'border-red-300' : 'border-gray-200'
                  } focus:border-rose-500 focus:outline-none transition-colors`}
                  min="18"
                  max="100"
                />
                {errors.age && <p className="mt-1 text-sm text-red-500">{errors.age}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none transition-colors bg-white"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${
                  errors.location ? 'border-red-300' : 'border-gray-200'
                } focus:border-rose-500 focus:outline-none transition-colors`}
                placeholder="e.g., New York, NY"
              />
              {errors.location && <p className="mt-1 text-sm text-red-500">{errors.location}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Tag className="w-4 h-4 text-rose-500" />
                Interests
              </label>
              <input
                type="text"
                value={interestsInput}
                onChange={(e) => setInterestsInput(e.target.value)}
                onKeyDown={handleInterestsKeyPress}
                className={`w-full px-4 py-3 rounded-xl border-2 ${
                  errors.interests ? 'border-red-300' : 'border-gray-200'
                } focus:border-rose-500 focus:outline-none transition-colors`}
                placeholder="Type an interest and press Enter"
              />
              {errors.interests && <p className="mt-1 text-sm text-red-500">{errors.interests}</p>}
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full text-sm font-medium"
                  >
                    {interest}
                    <button
                      type="button"
                      onClick={() => removeInterest(interest)}
                      className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Upload className="w-4 h-4 text-rose-500" />
                Profile Picture URL (optional)
              </label>
              <input
                type="text"
                value={formData.profile_picture}
                onChange={(e) => setFormData({ ...formData, profile_picture: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none transition-colors"
                placeholder="https://example.com/photo.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Bio (optional)</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none transition-colors resize-none"
                rows={3}
                placeholder="Tell us a bit about yourself..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Find My Match
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
