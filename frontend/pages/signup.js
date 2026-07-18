import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      localStorage.setItem('fikra_token', data.token);
      localStorage.setItem('fikra_user', JSON.stringify(data.user));
      
      setSuccess(true);
      setTimeout(() => router.push('/dashboard'), 1500);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-soft-cream">
      <Navbar />
      
      <div className="max-w-md mx-auto px-6 py-20">
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-soft border border-gray-50">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fikra-teal to-emerald-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-teal-100">
              <span className="text-2xl">✨</span>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Join Fikra 2Code</h1>
            <p className="text-gray-400">Create your free student account</p>
          </div>

          {success && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 text-green-600 text-sm font-medium border border-green-100 text-center">
              Account created! Redirecting to dashboard...
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-500 text-sm font-medium border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ahmed Ali"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-teal/30 focus:border-fikra-teal transition-all placeholder:text-gray-300"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ahmed@student.com"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-teal/30 focus:border-fikra-teal transition-all placeholder:text-gray-300"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-teal/30 focus:border-fikra-teal transition-all placeholder:text-gray-300"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-fikra-teal to-emerald-400 text-white font-extrabold text-lg shadow-soft hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Sign Up →'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-fikra-teal font-bold hover:underline">Log In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
