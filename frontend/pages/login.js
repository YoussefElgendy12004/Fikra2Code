import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Save token and user info to localStorage
      localStorage.setItem('fikra_token', data.token);
      localStorage.setItem('fikra_user', JSON.stringify(data.user));
      
      router.push('/dashboard');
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
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fikra-blue to-fikra-teal flex items-center justify-center mx-auto mb-5 shadow-lg shadow-blue-100">
              <span className="text-2xl">🔑</span>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Welcome Back!</h1>
            <p className="text-gray-400">Log in to continue your coding journey</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-500 text-sm font-medium border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@student.com"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-blue/30 focus:border-fikra-blue transition-all placeholder:text-gray-300"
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
                placeholder="Your password"
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-blue/30 focus:border-fikra-blue transition-all placeholder:text-gray-300"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-fikra-blue to-fikra-teal text-white font-extrabold text-lg shadow-soft hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Log In →'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-400">
            Don't have an account?{' '}
            <Link href="/signup" className="text-fikra-blue font-bold hover:underline">Sign Up</Link>
          </div>
          
          <div className="mt-6 p-4 rounded-xl bg-soft-blue text-xs text-gray-500 text-center">
            <strong>Demo Account:</strong><br />
            ahmed@student.com / student123
          </div>
        </div>
      </div>
    </div>
  );
}
