import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

/**
 * Navigation Bar Component
 * Shows links based on whether user is logged in
 */
export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('fikra_token');
    const userData = localStorage.getItem('fikra_user');
    if (token && userData) {
      setIsLoggedIn(true);
      try {
        const parsed = JSON.parse(userData);
        setUserName(parsed.name || '');
      } catch (e) {}
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('fikra_token');
    localStorage.removeItem('fikra_user');
    setIsLoggedIn(false);
    setUserName('');
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fikra-blue to-fikra-teal flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
            <span className="text-white font-extrabold text-lg">F2</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl text-gray-800 leading-none tracking-tight">Fikra <span className="text-fikra-blue">2Code</span></span>
            <span className="text-[10px] text-gray-400 font-medium tracking-wide">LEARN · CREATE · PLAY</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="#courses" className="text-gray-600 hover:text-fikra-blue font-medium transition-colors">Courses</Link>
          <Link href="#methodology" className="text-gray-600 hover:text-fikra-blue font-medium transition-colors">How It Works</Link>
          <a href="https://www.facebook.com/profile.php?id=61591410674880" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-fikra-blue font-medium transition-colors">Facebook</a>
          
          {!isLoggedIn ? (
            <div className="flex gap-3">
              <Link href="/login" className="px-5 py-2.5 rounded-xl text-fikra-blue font-semibold hover:bg-soft-blue transition-colors">Log In</Link>
              <Link href="/signup" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-fikra-blue to-fikra-teal text-white font-semibold shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all">Sign Up</Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Hi, <span className="text-fikra-blue font-bold">{userName}</span></span>
              <Link href="/dashboard" className="px-4 py-2 rounded-xl bg-soft-blue text-fikra-blue font-semibold hover:bg-fikra-blue hover:text-white transition-colors">Dashboard</Link>
              <button onClick={handleLogout} className="px-4 py-2 rounded-xl text-gray-400 hover:text-red-400 transition-colors text-sm font-medium">Logout</button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-soft-cream transition-colors" aria-label="Toggle menu">
          <div className="w-5 h-0.5 bg-gray-700 mb-1.5 rounded-full"></div>
          <div className="w-5 h-0.5 bg-gray-700 mb-1.5 rounded-full"></div>
          <div className="w-3 h-0.5 bg-gray-700 rounded-full"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 pt-2 bg-white border-t border-gray-50 space-y-3">
          <Link href="#courses" onClick={() => setMobileOpen(false)} className="block text-gray-600 font-medium py-2">Courses</Link>
          <Link href="#methodology" onClick={() => setMobileOpen(false)} className="block text-gray-600 font-medium py-2">How It Works</Link>
          <a href="https://www.facebook.com/profile.php?id=61591410674880" target="_blank" rel="noopener noreferrer" className="block text-gray-600 font-medium py-2">Facebook</a>
          {!isLoggedIn ? (
            <div className="flex gap-3 pt-2">
              <Link href="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-5 py-3 rounded-xl text-fikra-blue font-semibold border border-soft-blue">Log In</Link>
              <Link href="/signup" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-5 py-3 rounded-xl bg-gradient-to-r from-fikra-blue to-fikra-teal text-white font-semibold">Sign Up</Link>
            </div>
          ) : (
            <div className="pt-2 space-y-2">
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl bg-soft-blue text-fikra-blue font-bold">Dashboard</Link>
              <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-red-400 font-medium">Logout</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
