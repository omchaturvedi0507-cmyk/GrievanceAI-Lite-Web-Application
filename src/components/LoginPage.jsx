import { useState } from 'react';
import { DEMO_ACCOUNTS } from '../utils/complaints';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();

    if (normalized === DEMO_ACCOUNTS.user.email && password === 'demo123') {
      setError('');
      onLogin(DEMO_ACCOUNTS.user);
      return;
    }

    if (normalized === DEMO_ACCOUNTS.admin.email && password === 'admin123') {
      setError('');
      onLogin(DEMO_ACCOUNTS.admin);
      return;
    }

    setError(
      'Invalid demo credentials. Use one of the quick demo buttons above or check the demo email/password.'
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          Demo Login
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Choose a demo role for instant access, or sign in with the demo
          credentials below.
        </p>
      </div>

      {/* One-Click Demo Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/60 p-6">
          <div>
            <span className="inline-block rounded-full bg-blue-900 px-2.5 py-0.5 text-xs font-semibold text-white">
              Citizen Role
            </span>
            <h2 className="mt-3 text-lg font-bold text-blue-950">Demo User</h2>
            <p className="mt-1 text-sm text-slate-600">
              Submit new complaints, see live duplicate alerts, and track
              existing submissions.
            </p>
            <div className="mt-4 rounded-lg border border-blue-100 bg-white px-3 py-2 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-800">Email:</span>{' '}
                {DEMO_ACCOUNTS.user.email}
              </div>
              <div>
                <span className="font-semibold text-slate-800">Password:</span>{' '}
                demo123
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onLogin(DEMO_ACCOUNTS.user)}
            className="mt-5 w-full rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Continue as Demo User
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-white p-6 shadow-xs">
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-900">
              Staff Role
            </span>
            <h2 className="mt-3 text-lg font-bold text-blue-950">Demo Admin</h2>
            <p className="mt-1 text-sm text-slate-600">
              View complaint totals, update complaint statuses, and monitor
              repeated categories.
            </p>
            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-800">Email:</span>{' '}
                {DEMO_ACCOUNTS.admin.email}
              </div>
              <div>
                <span className="font-semibold text-slate-800">Password:</span>{' '}
                admin123
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onLogin(DEMO_ACCOUNTS.admin)}
            className="mt-5 w-full rounded-lg border border-blue-900 bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-50"
          >
            Continue as Demo Admin
          </button>
        </div>
      </div>

      {/* Standard Form Option */}
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-semibold text-blue-950">
          Or Sign In with Demo Credentials
        </h3>
        <form onSubmit={handleFormSubmit} className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@grievanceai.demo"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="demo123"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Sign In
            </button>
          </div>
        </form>
        {error && (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
