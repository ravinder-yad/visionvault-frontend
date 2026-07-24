import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../utils/validators';
import useAuth from '../../hooks/useAuth';
import { showToast } from '../../utils/toast';

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser, loading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    const res = await registerUser(data.name, data.email, data.password);
    if (res.success) {
      showToast.success('Account created successfully! Welcome to VisionVault.');
      navigate('/');
    } else {
      showToast.error(res.error || 'Failed to register account');
    }
  };

  return (
    <>
      <Helmet>
        <title>Create Account | VisionVault</title>
      </Helmet>

      <div>
        <h1 className="text-3xl font-serif font-black text-primary mb-2">Create Account</h1>
        <p className="text-xs text-gray-500 mb-8 font-medium">
          Create an account to track deliveries, store recommendations, and place orders quickly.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Full Name</label>
            <input
              type="text"
              {...register('name')}
              className="w-full border border-border focus:border-accent outline-none px-4 py-3 rounded-lg text-sm bg-white"
              placeholder="e.g. John Doe"
            />
            {errors.name && <span className="text-[10px] text-red-500 mt-1 block">{errors.name.message}</span>}
          </div>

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
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Password</label>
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
            {loading ? 'Registering...' : 'Create Account'}
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-6 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:underline font-bold">
            Sign In
          </Link>
        </p>
      </div>
    </>
  );
}
