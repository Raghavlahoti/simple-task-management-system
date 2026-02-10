'use client';

import { useEffect, useState } from 'react';
import { api } from '../services/api';

interface Task {
  id: string;
  title: string;
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');

  const loadTasks = async () => {
    const token = localStorage.getItem('accessToken');
    const data = await api('/tasks', 'GET', undefined, token);
    setTasks(data || []);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    const token = localStorage.getItem('accessToken');
    await api('/tasks', 'POST', { title }, token);
    setTitle('');
    loadTasks();
  };

  const deleteTask = async (id: string) => {
    const token = localStorage.getItem('accessToken');
    await api(`/tasks/${id}`, 'DELETE', undefined, token);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f1115] flex items-start justify-center pt-20 text-white">
      {/* CARD */}
      <div className="w-full max-w-xl bg-[#1b1f26] rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-semibold text-center mb-6">
          My Tasks
        </h1>

        {/* ADD TASK */}
        <div className="flex gap-3 mb-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task"
            className="flex-1 rounded-lg bg-[#2a2f38] px-4 py-2 outline-none"
          />
          <button
            onClick={addTask}
            className="rounded-lg bg-emerald-500 px-5 font-semibold text-black"
          >
            Add
          </button>
        </div>

        {/* TASK LIST */}
        {tasks.length === 0 ? (
          <p className="text-center text-gray-400">
            No tasks yet
          </p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center bg-[#2a2f38] rounded-lg px-4 py-3"
              >
                <span>{task.title}</span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-400 hover:text-red-500"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
