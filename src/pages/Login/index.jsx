import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../utils/validators';
import useAuth from '../../hooks/useAuth';
import { showToast } from '../../utils/toast';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();

  const from = location.state?.from?.pathname || '/';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    const res = await login(data.email, data.password);
    if (res.success) {
      showToast.success('Login Successful! Welcome to VisionVault.');
      navigate(from, { replace: true });
    } else {
      showToast.error(res.error || 'Failed to authenticate');
    }
  };

  return (
    <>
      <Helmet>
        <title>Login | Access Your Account | VisionVault</title>
      </Helmet>

      <div>
        <h1 className="text-3xl font-serif font-black text-primary mb-2">Welcome Back</h1>
        <p className="text-xs text-gray-500 mb-8 font-medium">
          Enter your credentials to access your orders and virtual eyewear sizing drawer.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email Address</label>
            <input
              type="email"
              {...register('email')}
              className="w-full border border-border focus:border-accent outline-none px-4 py-3 rounded-lg text-sm bg-white"
              placeholder="name@example.com"
            />
            {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email.message}</span>}
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-gray-500">Password</label>
              <Link to="/forgot-password" className="text-xs text-accent hover:underline font-semibold">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              {...register('password')}
              className="w-full border border-border focus:border-accent outline-none px-4 py-3 rounded-lg text-sm bg-white"
              placeholder="••••••••"
            />
            {errors.password && <span className="text-[10px] text-red-500 mt-1 block">{errors.password.message}</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 text-sm font-semibold cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-6 text-center">
          Don't have an account?{' '}
          <Link to="/register" className="text-accent hover:underline font-bold">
            Create Account
          </Link>
        </p>
      </div>
    </>
  );
}
