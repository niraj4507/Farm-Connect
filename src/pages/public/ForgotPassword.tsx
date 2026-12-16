import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, MailCheck } from 'lucide-react';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <div className="container-app flex min-h-[70vh] items-center justify-center py-12">
      <div className="card w-full max-w-md p-8">
        {sent ? (
          <div className="text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
              <MailCheck size={26} />
            </span>
            <h1 className="mt-4 font-display text-xl font-bold text-primary-900">Check your email</h1>
            <p className="mt-2 text-sm text-gray-500">
              If an account exists with that address, a password reset link is on its way.
              (In this demo no email is actually sent.)
            </p>
            <Link to="/login" className="btn-primary mt-6 w-full">Back to sign in</Link>
          </div>
        ) : (
          <>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <KeyRound size={22} />
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold text-primary-900">Forgot password?</h1>
            <p className="mt-2 text-sm text-gray-500">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={submit} className="mt-6 space-y-5">
              <div>
                <label className="label" htmlFor="fpemail">Email</label>
                <input id="fpemail" type="email" required className="input" placeholder="you@example.com" />
              </div>
              <button className="btn-primary w-full">Send reset link</button>
            </form>
            <p className="mt-5 text-center text-sm text-gray-500">
              Remembered it? <Link to="/login" className="font-semibold text-primary-700 hover:underline">Sign in</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
