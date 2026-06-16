'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAppDispatch } from '@/store/hooks';
import { loginSuccess, setLoading } from '@/store/slices/authSlice';
import { useRouter } from 'next/navigation';
import { Activity, Mail, Lock, AlertCircle } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setErrorMsg(null);
    dispatch(setLoading(true));
    
    try {
      // Simulate API response delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock user authentication
      if (data.email === 'admin@clinic.com' && data.password === 'admin123') {
        const mockUser = {
          id: 'usr_1',
          name: 'Dr. Sarah Connor',
          email: 'admin@clinic.com',
        };
        const mockToken = 'mock_jwt_token_clinic_plus';

        // Save simulated cookies so NextMiddleware lets us through
        document.cookie = `auth_token=${mockToken}; path=/; max-age=86400; SameSite=Lax`;

        // Store user in Redux State
        dispatch(loginSuccess({ user: mockUser, token: mockToken }));
        
        // Redirect to dashboard
        router.push('/dashboard');
      } else {
        setErrorMsg('Invalid email or password. Hint: Use admin@clinic.com / admin123');
        dispatch(setLoading(false));
      }
    } catch (err) {
      setErrorMsg('Something went wrong. Please try again.');
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="space-y-6">
      {/* Title / Logo */}
      <div className="flex flex-col items-center text-center">
        <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 mb-4">
          <Activity className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome Back</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Access your ClinicPlus dashboard
        </p>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg text-sm flex gap-2 items-start">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email Field */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail className="h-5 w-5" />
            </div>
            <input
              {...register('email')}
              type="email"
              className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border ${
                errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
              } rounded-lg text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
              placeholder="name@clinic.com"
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock className="h-5 w-5" />
            </div>
            <input
              {...register('password')}
              type="password"
              className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border ${
                errors.password ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
              } rounded-lg text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
              placeholder="••••••••"
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-500/10 mt-2"
        >
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      {/* Hints */}
      <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-800">
        <p className="text-xs text-slate-400">
          Demo login: <span className="font-semibold text-slate-600 dark:text-slate-300">admin@clinic.com</span> / <span className="font-semibold text-slate-600 dark:text-slate-300">admin123</span>
        </p>
      </div>
    </div>
  );
}
