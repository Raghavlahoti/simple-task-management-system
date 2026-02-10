'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../services/api';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const register = async () => {
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    await api('/auth/register', 'POST', { name, email, password });
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#0f1115] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#1b1f26] rounded-2xl p-8 shadow-2xl">
        <h2 className="text-2xl font-semibold text-white text-center mb-2">
          Create Account
        </h2>
        <p className="text-sm text-gray-400 text-center mb-6">
          Get started in seconds
        </p>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#2a2f38] px-4 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Email Address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#2a2f38] px-4 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500"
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
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#2a2f38] px-4 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            onClick={register}
            className="w-full mt-2 rounded-lg bg-emerald-500 py-2 font-semibold text-black hover:bg-emerald-400 transition"
          >
            Create Account
          </button>
        </div>

        <p className="text-sm text-gray-400 text-center mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-emerald-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
