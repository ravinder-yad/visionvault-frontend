import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { showToast } from '../../utils/toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      showToast.success('Password reset link sent to ' + email);
    }
  };

  return (
    <>
      <Helmet>
        <title>Forgot Password | Recover Account | VisionVault</title>
      </Helmet>

      <div>
        <h1 className="text-3xl font-serif font-black text-primary mb-2">Recover Password</h1>
        
        {!submitted ? (
          <>
            <p className="text-xs text-gray-500 mb-8 font-medium">
              Enter your registered email address below, and we will email you a link to reset your account password.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full border border-border focus:border-accent outline-none px-4 py-3 rounded-lg text-sm bg-white"
                  placeholder="name@example.com"
                />
              </div>

              <button type="submit" className="w-full btn-primary py-3 text-sm font-semibold cursor-pointer">
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="bg-light-gray border border-border p-6 rounded-xl text-center">
            <span className="text-2xl mb-2 block">✉️</span>
            <h3 className="font-bold text-sm text-primary mb-2">Check Your Inbox</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-6">
              If an account exists with <span className="font-semibold">{email}</span>, you will receive instructions on how to reset your password shortly.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-secondary py-2 px-4 text-xs font-semibold">
              Try Another Email
            </button>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-6 text-center">
          Remember your password?{' '}
          <Link to="/login" className="text-accent hover:underline font-bold">
            Sign In
          </Link>
        </p>
      </div>
    </>
  );
}
