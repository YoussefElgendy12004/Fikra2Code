import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Navbar from '../../components/Navbar';

export default function TaskPage() {
  const router = useRouter();
  const { id } = router.query;
  
  const [task, setTask] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [scratchLink, setScratchLink] = useState('');
  const [pythonCode, setPythonCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  useEffect(() => {
    const token = localStorage.getItem('fikra_token');
    
    if (!token) {
      router.push('/login');
      return;
    }

    if (!id) return;

    fetchTask(token, id);
    fetchSubmission(token, id);
  }, [id, router]);

  const fetchTask = async (token, taskId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setTask(data.task);
    } catch (e) {
      console.error('Failed to fetch task');
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmission = async (token, taskId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/submissions/task/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.submission) {
        setSubmission(data.submission);
        if (data.submission.scratchRemixLink) setScratchLink(data.submission.scratchRemixLink);
        if (data.submission.pythonCode) setPythonCode(data.submission.pythonCode);
      }
    } catch (e) {
      console.error('Failed to fetch submission');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    const token = localStorage.getItem('fikra_token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const payload = { taskId: id };
      
      if (task.category === 'scratch') {
        payload.scratchRemixLink = scratchLink;
        if (!scratchLink.trim()) throw new Error('Please enter your Scratch remix link');
      } else if (task.category === 'python') {
        payload.pythonCode = pythonCode;
        if (!pythonCode.trim()) throw new Error('Please enter your Python code');
      }

      const res = await fetch('http://localhost:5000/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Submission failed');
      
      setSubmission(data.submission);
      setMessageType('success');
      setMessage('Great job! Your homework has been submitted successfully! 🎉');
      
      // Refresh after a moment
      setTimeout(() => router.push('/dashboard'), 2000);
    } catch (err) {
      setMessage(err.message || 'Submission failed');
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !task) {
    return (
      <div className="min-h-screen bg-soft-cream">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <div className="w-12 h-12 border-4 border-fikra-blue border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-soft-cream">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-fikra-blue font-medium mb-8 transition-colors">
          ← Back to Dashboard
        </Link>

        <div className="bg-white rounded-[2.5rem] shadow-soft border border-gray-50 overflow-hidden">
          {/* Header */}
          <div className={`p-8 lg:p-12 ${task.category === 'scratch' ? 'bg-gradient-to-r from-amber-50 to-orange-50' : 'bg-gradient-to-r from-blue-50 to-cyan-50'}`}>
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wide ${task.category === 'scratch' ? 'bg-fikra-orange/10 text-fikra-orange' : 'bg-fikra-blue/10 text-fikra-blue'}`}>
                {task.category}
              </span>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${task.difficulty === 'easy' ? 'bg-green-50 text-green-600' : task.difficulty === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-500'}`}>
                {task.difficulty}
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-4">{task.title}</h1>
            <p className="text-lg text-gray-500 leading-relaxed">{task.description}</p>
          </div>

          <div className="p-8 lg:p-12">
            {/* Scratch Project Link */}
            {task.category === 'scratch' && task.scratchLink && (
              <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100">
                <h3 className="font-extrabold text-gray-800 mb-3 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-fikra-orange text-white flex items-center justify-center text-sm">🎮</span>
                  Scratch Project
                </h3>
                <a href={task.scratchLink} target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-3 rounded-xl bg-fikra-orange text-white font-bold hover:bg-amber-500 transition-colors shadow-md shadow-orange-200/30">
                  Open Scratch Project →
                </a>
                <p className="text-sm text-gray-400 mt-3">Click the link above to open the original Scratch project. Make a Remix, then submit your remix link below!</p>
              </div>
            )}

            {/* Python Starter Code */}
            {task.category === 'python' && task.starterCode && (
              <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100">
                <h3 className="font-extrabold text-gray-800 mb-3 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-fikra-blue text-white flex items-center justify-center text-sm">🐍</span>
                  Starter Code
                </h3>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm overflow-x-auto shadow-inner">
                  <code>{task.starterCode}</code>
                </pre>
              </div>
            )}

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-extrabold text-xl text-gray-800">Submit Your Homework</h3>

              {task.category === 'scratch' ? (
                <div>
                  <label htmlFor="scratchLink" className="block text-sm font-bold text-gray-700 mb-2">Your Scratch Remix Link</label>
                  <input
                    id="scratchLink"
                    type="url"
                    value={scratchLink}
                    onChange={(e) => setScratchLink(e.target.value)}
                    placeholder="https://scratch.mit.edu/projects/123456789/"
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-orange/30 focus:border-fikra-orange transition-all placeholder:text-gray-300"
                    required
                  />
                  <p className="text-xs text-gray-400 mt-2">Paste the link to your Remix project from Scratch</p>
                </div>
              ) : (
                <div>
                  <label htmlFor="pythonCode" className="block text-sm font-bold text-gray-700 mb-2">Your Python Code</label>
                  <textarea
                    id="pythonCode"
                    value={pythonCode}
                    onChange={(e) => setPythonCode(e.target.value)}
                    rows={8}
                    placeholder="# Write your Python code here..."
                    className="w-full px-5 py-4 rounded-2xl bg-gray-900 text-green-400 font-mono text-sm border border-gray-800 focus:outline-none focus:ring-2 focus:ring-fikra-blue/30 focus:border-fikra-blue transition-all placeholder:text-gray-600 resize-y"
                    required
                  />
                </div>
              )}

              {message && (
                <div className={`p-4 rounded-xl text-sm font-medium border ${messageType === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-500 border-red-100'}`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || (messageType === 'success')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-fikra-blue to-fikra-teal text-white font-extrabold text-lg shadow-soft hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : submission ? 'Update Submission →' : 'Submit Homework →'}
              </button>

              {submission && (
                <div className="p-4 rounded-xl bg-green-50 text-green-700 text-sm font-medium border border-green-100 text-center">
                  ✓ You already submitted this task on {new Date(submission.submittedAt).toLocaleDateString()}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
