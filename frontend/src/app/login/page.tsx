'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../services/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    const data = await api('/auth/login', 'POST', { email, password });
    localStorage.setItem('accessToken', data.accessToken);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0f1115] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#1b1f26] rounded-2xl p-8 shadow-2xl">
        <h2 className="text-2xl font-semibold text-white text-center mb-2">
          Welcome Back
        </h2>
        <p className="text-sm text-gray-400 text-center mb-6">
          Sign in to your account
        </p>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Email Address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#2a2f38] px-4 py-2 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#2a2f38] px-4 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="••••••••"
            />
          </div>

          <button
            onClick={login}
            className="w-full mt-2 rounded-lg bg-emerald-500 py-2 font-semibold text-black hover:bg-emerald-400 transition"
          >
            Sign In
          </button>
        </div>

        <p className="text-sm text-gray-400 text-center mt-6">
          Don’t have an account?{' '}
          <Link href="/register" className="text-emerald-400 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
