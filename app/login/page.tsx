'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push('/');
        router.refresh();
      } else {
        setError(data.error || 'Invalid password');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-mountain-900 via-forest-800 to-mountain-800 p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-2">
            🏔️
          </h1>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            Seattle Adventures
          </h2>
          <p className="text-sand-200 text-lg">
            Our Pacific Northwest Bucket List
          </p>
        </div>

        {/* Login Card */}
        <div className="card paper-texture animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="Enter password"
                required
                autoFocus
              />
            </div>

            {error && (
              <div className="p-3 bg-sunset-50 border-2 border-sunset-200 rounded-lg text-sunset-800 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Unlocking...' : 'Enter'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t-2 border-sand-200">
            <p className="text-xs text-mountain-600 text-center">
              This is a private bucket list for our Seattle adventures.
              <br />
              If you're supposed to have access, you know the password! 🌲
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sand-300 text-sm animate-fade-in animate-delay-300">
          <p>Made with ❤️ for remembering our adventures</p>
        </div>
      </div>
    </div>
  );
}
