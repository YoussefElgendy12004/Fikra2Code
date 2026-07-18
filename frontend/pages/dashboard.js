import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('fikra_token');
    const userData = localStorage.getItem('fikra_user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    
    try {
      setUser(JSON.parse(userData));
      fetchTasks(token);
      fetchMySubmissions(token);
    } catch (e) {
      router.push('/login');
    }
  }, [router]);

  const fetchTasks = async (token) => {
    try {
      const res = await fetch('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setTasks(data.tasks);
    } catch (e) {
      console.error('Failed to fetch tasks');
    }
  };

  const fetchMySubmissions = async (token) => {
    try {
      const res = await fetch('http://localhost:5000/api/submissions/my', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setSubmissions(data.submissions);
        setLoading(false);
      }
    } catch (e) {
      console.error('Failed to fetch submissions');
      setLoading(false);
    }
  };

  // Check if a task is completed
  const isTaskCompleted = (taskId) => {
    return submissions.some(sub => sub.task._id === taskId || sub.task === taskId);
  };

  // Get submission for task
  const getSubmission = (taskId) => {
    return submissions.find(sub => sub.task._id === taskId || sub.task === taskId);
  };

  if (!user) {
    return <div className="min-h-screen bg-soft-cream flex items-center justify-center"><div className="w-10 h-10 border-4 border-fikra-blue border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="min-h-screen bg-soft-cream">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-fikra-blue via-fikra-teal to-emerald-400 rounded-[2rem] p-8 lg:p-12 text-white shadow-xl shadow-blue-200/30 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/3 -translate-y-1/3"></div>
          <div className="relative z-10">
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-3">Welcome, {user.name}! 👋</h1>
            <p className="text-xl text-white/90 max-w-xl">Ready to learn something new? Pick a task and start coding with Scratch or Python.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Tasks */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-gray-800">Available Tasks</h2>
              <span className="text-sm text-gray-400 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100 font-medium">{tasks.length} tasks</span>
            </div>

            {loading ? (
              <div className="grid gap-4">
                {[1,2,3].map(i => (
                  <div key={i} className="bg-white rounded-2xl p-6 shadow-card border border-gray-50 animate-pulse">
                    <div className="h-6 bg-gray-100 rounded-lg w-48 mb-3"></div>
                    <div className="h-4 bg-gray-100 rounded-lg w-96 mb-4"></div>
                    <div className="flex gap-2">
                      <div className="h-4 w-16 bg-gray-100 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-5">
                {tasks.map(task => {
                  const completed = isTaskCompleted(task._id);
                  const submission = getSubmission(task._id);
                  
                  return (
                    <div key={task._id} className={`bg-white rounded-[2rem] p-7 shadow-card border transition-all duration-300 ${completed ? 'border-green-100 bg-gradient-to-r from-green-50/40 to-white' : 'border-gray-50 hover:shadow-soft hover:-translate-y-1'}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wide ${task.category === 'scratch' ? 'bg-fikra-orange/10 text-fikra-orange' : 'bg-fikra-blue/10 text-fikra-blue'}`}>
                              {task.category}
                            </span>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${task.difficulty === 'easy' ? 'bg-green-50 text-green-600' : task.difficulty === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-500'}`}>
                              {task.difficulty}
                            </span>
                          </div>
                          <h3 className="text-xl font-extrabold text-gray-800 mb-1">{task.title}</h3>
                        </div>
                        {completed && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-600 text-xs font-extrabold border border-green-100">
                            <span>✓</span> Completed
                          </div>
                        )}
                      </div>
                      
                      <p className="text-gray-500 mb-5 leading-relaxed">{task.description}</p>
                      
                      <div className="flex flex-wrap gap-3">
                        <Link href={`/task/${task._id}`} className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${completed ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-fikra-blue text-white hover:bg-blue-600 shadow-md shadow-blue-200/20 hover:shadow-lg'}`}>
                          {completed ? 'View Submission' : 'Open Task →'}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar - Submissions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-7 shadow-card border border-gray-50 sticky top-24">
              <h3 className="text-xl font-extrabold text-gray-800 mb-5 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-fikra-purple to-fikra-coral flex items-center justify-center text-white text-sm">📊</span>
                Your Progress
              </h3>
              
              <div className="space-y-3">
                {submissions.length === 0 ? (
                  <p className="text-sm text-gray-400 py-8 text-center">No submissions yet. Pick a task and start!</p>
                ) : (
                  submissions.map(sub => (
                    <Link key={sub._id} href={`/task/${sub.task._id}`} className="block p-4 rounded-xl bg-soft-cream hover:bg-soft-blue transition-colors border border-transparent hover:border-blue-100 group">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-gray-500 shadow-sm">{sub.task?.category || 'task'}</span>
                        <span className="text-[10px] text-gray-300">{new Date(sub.submittedAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-bold text-gray-700 group-hover:text-fikra-blue transition-colors">{sub.task?.title || 'Task'}</h4>
                      <div className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
                        ✓ Submitted
                      </div>
                    </Link>
                  ))
                )}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 font-medium">Completed</span>
                  <span className="font-extrabold text-gray-800">{submissions.length} / {tasks.length}</span>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-fikra-blue to-fikra-teal rounded-full transition-all duration-500"
                    style={{ width: tasks.length ? `${(submissions.length / tasks.length) * 100}%` : '0%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
