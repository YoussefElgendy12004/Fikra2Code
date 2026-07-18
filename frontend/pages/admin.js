import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function AdminPage() {
  const [submissions, setSubmissions] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: '', description: '', category: 'scratch', difficulty: 'easy', scratchLink: '', starterCode: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('fikra_token');
    const user = localStorage.getItem('fikra_user');
    
    if (!token || !user) {
      window.location.href = '/login';
      return;
    }
    
    try {
      const parsed = JSON.parse(user);
      if (parsed.role !== 'admin') {
        window.location.href = '/dashboard';
        return;
      }
      fetchData(token);
    } catch (e) {
      window.location.href = '/login';
    }
  }, []);

  const fetchData = async (token) => {
    try {
      const [subRes, taskRes] = await Promise.all([
        fetch('http://localhost:5000/api/submissions', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('http://localhost:5000/api/tasks', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      const subData = await subRes.json();
      const taskData = await taskRes.json();
      if (subRes.ok) setSubmissions(subData.submissions || []);
      if (taskRes.ok) setTasks(taskData.tasks || []);
    } catch (e) {
      console.error('Failed to fetch admin data');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('fikra_token');
    
    try {
      const res = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newTask)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Task created successfully!');
        setTasks(prev => [...prev, data.task]);
        setNewTask({ title: '', description: '', category: 'scratch', difficulty: 'easy', scratchLink: '', starterCode: '' });
      } else {
        setMessage(data.message || 'Failed to create task');
      }
    } catch (e) {
      setMessage('Error creating task');
    }
  };

  return (
    <div className="min-h-screen bg-soft-cream">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-400 mb-10">Manage tasks and view student submissions</p>

        {/* Create Task */}
        <div className="bg-white rounded-[2rem] p-8 shadow-card border border-gray-50 mb-10">
          <h2 className="text-xl font-extrabold text-gray-800 mb-5">Add New Task</h2>
          {message && <div className="mb-4 p-3 rounded-lg bg-green-50 text-green-600 text-sm font-medium">{message}</div>}
          <form onSubmit={handleCreateTask} className="grid md:grid-cols-2 gap-4">
            <input type="text" placeholder="Task Title" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-blue/30" required />
            <select value={newTask.category} onChange={e => setNewTask({...newTask, category: e.target.value})} className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-blue/30">
              <option value="scratch">Scratch</option>
              <option value="python">Python</option>
            </select>
            <textarea placeholder="Description" value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} className="md:col-span-2 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-blue/30 h-24 resize-none" required />
            <input type="text" placeholder="Scratch Link (if scratch)" value={newTask.scratchLink} onChange={e => setNewTask({...newTask, scratchLink: e.target.value})} className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 font-medium focus:outline-none focus:ring-2 focus:ring-fikra-blue/30" />
            <textarea placeholder="Python Starter Code (if python)" value={newTask.starterCode} onChange={e => setNewTask({...newTask, starterCode: e.target.value})} className="px-4 py-3 rounded-xl bg-gray-900 text-green-400 font-mono text-sm border border-gray-800 focus:outline-none focus:ring-2 focus:ring-fikra-blue/30 h-24 resize-none md:col-span-2" />
            <button type="submit" className="md:col-span-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-fikra-blue to-fikra-teal text-white font-extrabold hover:shadow-lg transition-all">Create Task</button>
          </form>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Submissions */}
          <div className="bg-white rounded-[2rem] p-8 shadow-card border border-gray-50">
            <h2 className="text-xl font-extrabold text-gray-800 mb-5">Student Submissions</h2>
            <div className="space-y-3">
              {submissions.length === 0 ? <p className="text-sm text-gray-400">No submissions yet.</p> : submissions.map(sub => (
                <div key={sub._id} className="p-4 rounded-xl bg-soft-cream border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-gray-800">{sub.task?.title || 'Task'}</h4>
                    <span className="text-xs text-gray-400">{sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString() : ''}</span>
                  </div>
                  <p className="text-sm text-gray-500">Student: <span className="font-bold text-fikra-blue">{sub.student?.name || 'Unknown'}</span> ({sub.student?.email || 'No email'})</p>
                  {sub.scratchRemixLink && <a href={sub.scratchRemixLink} target="_blank" rel="noopener noreferrer" className="text-xs text-fikra-orange hover:underline mt-1 inline-block">View Scratch Remix →</a>}
                  {sub.pythonCode && <pre className="bg-gray-900 text-green-400 text-xs p-2 rounded-lg mt-2 overflow-x-auto">{sub.pythonCode.slice(0, 100)}...</pre>}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="bg-white rounded-[2rem] p-8 shadow-card border border-gray-50">
            <h2 className="text-xl font-extrabold text-gray-800 mb-5">All Tasks ({tasks.length})</h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {tasks.map(task => (
                <div key={task._id} className="p-4 rounded-xl bg-soft-cream border border-gray-100">
                  <h4 className="font-bold text-gray-800">{task.title}</h4>
                  <p className="text-xs text-gray-400 mt-1">{task.category} · {task.difficulty}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
