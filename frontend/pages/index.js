import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-soft-cream font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-card border border-gray-100">
                <span className="w-2 h-2 rounded-full bg-fikra-teal animate-pulse"></span>
                <span className="text-sm font-semibold text-gray-600">Teaching Kids Aged 7–14</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-800 leading-[1.1] tracking-tight">
                Learn Coding <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fikra-blue to-fikra-teal">With Fun!</span>
              </h1>
              
              <p className="text-xl text-gray-500 leading-relaxed max-w-lg">
                Fikra 2Code teaches programming to kids using Scratch and Python. We make learning to code exciting, interactive, and easy to understand.
              </p>
              
              <div className="flex gap-4 pt-4">
                <Link href="/signup" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-fikra-blue to-fikra-teal text-white font-bold text-lg shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  Start Learning →
                </Link>
                <a href="#courses" className="px-8 py-4 rounded-2xl bg-white text-gray-700 font-bold text-lg shadow-card hover:shadow-lg transition-all border border-gray-100">
                  Explore Courses
                </a>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-fikra-yellow/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-fikra-coral/20 rounded-full blur-3xl"></div>
              
              <div className="relative bg-white rounded-[2rem] p-8 shadow-soft border border-gray-50">
                <div className="flex gap-4 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="bg-gradient-to-br from-fikra-blue/10 to-fikra-teal/10 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-fikra-orange/20 flex items-center justify-center">
                      <span className="text-xl">🐱</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-fikra-orange/30 rounded-md w-32 mb-1.5"></div>
                      <div className="h-2 bg-fikra-orange/20 rounded-md w-20"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-fikra-blue/20 flex items-center justify-center">
                      <span className="text-xl">🐍</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-fikra-blue/30 rounded-md w-28 mb-1.5"></div>
                      <div className="h-2 bg-fikra-blue/20 rounded-md w-24"></div>
                    </div>
                  </div>
                  <div className="h-12 bg-gradient-to-r from-fikra-blue/20 via-fikra-teal/20 to-fikra-orange/20 rounded-lg flex items-center px-4 gap-2">
                    <span className="text-2xl">🎮</span>
                    <span className="text-sm font-bold text-gray-500">Make it Move!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-5">Our Courses</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Two exciting paths to learn programming. Pick one or try both!</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Scratch Course */}
          <div className="group bg-white rounded-[2rem] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-gray-50 hover:-translate-y-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fikra-orange to-amber-400 flex items-center justify-center mb-6 shadow-lg shadow-orange-100 group-hover:scale-110 transition-transform">
              <span className="text-3xl">🐱</span>
            </div>
            <h3 className="text-2xl font-extrabold text-gray-800 mb-3">Scratch Programming</h3>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Visual, block-based coding perfect for beginners. Kids drag and drop blocks to create games, animations, and interactive stories. No typing required!
            </p>
            <ul className="space-y-2 mb-6">
              {['Create animations', 'Build simple games', 'Learn logic basics', 'Remix community projects'].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <span className="w-5 h-5 rounded-full bg-fikra-orange/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-[10px] text-fikra-orange">✓</span>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup" className="inline-flex items-center gap-2 text-fikra-orange font-bold hover:underline">
              Get Started →
            </Link>
          </div>

          {/* Python Course */}
          <div className="group bg-white rounded-[2rem] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-gray-50 hover:-translate-y-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fikra-blue to-cyan-400 flex items-center justify-center mb-6 shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform">
              <span className="text-3xl">🐍</span>
            </div>
            <h3 className="text-2xl font-extrabold text-gray-800 mb-3">Python Basics</h3>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Real text-based programming for kids ready to level up. Learn to write actual code, build calculators, games, and simple apps with Python.
            </p>
            <ul className="space-y-2 mb-6">
              {['Write real code', 'Make calculators', 'Simple games', 'Understand variables'].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <span className="w-5 h-5 rounded-full bg-fikra-blue/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-[10px] text-fikra-blue">✓</span>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup" className="inline-flex items-center gap-2 text-fikra-blue font-bold hover:underline">
              Get Started →
            </Link>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section id="methodology" className="bg-white rounded-[3rem] mx-6 lg:mx-12 shadow-soft border border-gray-50 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6">How We Teach</h2>
              <div className="space-y-6">
                {[
                  { num: '01', title: 'Learn by Doing', desc: 'Every lesson includes hands-on projects. Kids build real things from day one.' },
                  { num: '02', title: 'Small Steps', desc: 'Complex concepts are broken into bite-sized pieces that kids can understand.' },
                  { num: '03', title: 'Play & Create', desc: 'Coding is presented as a creative tool, not just math and logic.' },
                  { num: '04', title: 'Immediate Feedback', desc: 'Kids see their code work instantly — no long lectures, just instant results.' },
                ].map(step => (
                  <div key={step.num} className="flex gap-5 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fikra-teal to-emerald-400 flex items-center justify-center text-white font-extrabold shadow-lg shadow-teal-100 flex-shrink-0 group-hover:scale-110 transition-transform">
                      {step.num}
                    </div>
                    <div>
                      <h4 className="text-xl font-extrabold text-gray-800 mb-1">{step.title}</h4>
                      <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-fikra-purple/20 to-fikra-coral/20 rounded-full blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-fikra-blue/5 via-fikra-teal/5 to-fikra-orange/5 rounded-[2.5rem] p-10 border border-gray-100">
                <blockquote className="text-2xl lg:text-3xl font-bold text-gray-700 leading-relaxed mb-6">
                  "The best way to learn programming is to <span className="text-fikra-blue">make something</span> and then <span className="text-fikra-teal">show it to others</span>."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-fikra-blue to-fikra-teal flex items-center justify-center text-white font-extrabold shadow-lg shadow-blue-100">F2</div>
                  <div>
                    <p className="font-bold text-gray-800">Fikra 2Code Team</p>
                    <p className="text-sm text-gray-400">Teaching kids to code since 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-r from-fikra-blue via-fikra-teal to-fikra-orange rounded-[3rem] p-12 lg:p-16 text-white shadow-xl shadow-blue-200/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl lg:text-6xl font-extrabold mb-6">Ready to Start Coding?</h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">Join Fikra 2Code today. Create your free student account and start with Scratch or Python.</p>
            <Link href="/signup" className="inline-block px-10 py-5 rounded-2xl bg-white text-fikra-blue font-extrabold text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              Sign Up Free →
            </Link>
            <p className="text-sm text-white/60 mt-6">No credit card required. Start with a free account today.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white rounded-t-[3rem] mx-4 lg:mx-8 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fikra-blue to-fikra-teal flex items-center justify-center">
                  <span className="text-white font-extrabold text-lg">F2</span>
                </div>
                <span className="font-extrabold text-2xl">Fikra 2Code</span>
              </div>
              <p className="text-gray-400 leading-relaxed">Teaching programming to kids aged 7-14 through fun, interactive lessons in Scratch and Python.</p>
            </div>
            <div>
              <h4 className="font-extrabold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#courses" className="hover:text-white transition-colors">Courses</Link></li>
                <li><Link href="#methodology" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/login" className="hover:text-white transition-colors">Student Login</Link></li>
                <li><Link href="/signup" className="hover:text-white transition-colors">Sign Up</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-extrabold text-lg mb-4">Follow Us</h4>
              <a href="https://www.facebook.com/profile.php?id=61591410674880" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1877F2] text-white font-bold hover:bg-[#166fe5] transition-colors shadow-lg shadow-blue-900/20">
                <span>Facebook</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            © 2026 Fikra 2Code Academy. Built with care for young coders.
          </div>
        </div>
      </footer>
    </div>
  );
}
