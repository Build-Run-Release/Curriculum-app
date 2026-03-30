'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Mail, Eye, EyeOff, Check, X, AlertCircle } from 'lucide-react';
import { useUser } from '@/hooks/use-user';

interface FormData {
  email: string;
  password: string;
  confirmPassword?: string;
  name?: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  name?: string;
  general?: string;
}

export default function AuthPage() {
  const { user, setUser } = useUser();
  const searchParams = useSearchParams();
  const [isSignUp, setIsSignUp] = useState(searchParams?.get('mode') === 'signup');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      window.location.href = '/profile';
    }
  }, [user]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid) {
        newErrors.password = passwordValidation.errors[0];
      }
    }

    // Confirm password validation (sign up only)
    if (isSignUp) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
      } else if (formData.name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock authentication success
      const mockUser = {
        id: 'user-' + Date.now(),
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
        tier: 'FREE',
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      };

      setUser(mockUser);
      
      // Redirect to profile or intended page
      const returnUrl = searchParams?.get('return') || '/profile';
      window.location.href = returnUrl;
      
    } catch (error) {
      setErrors({ general: 'Authentication failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const passwordValidation = validatePassword(formData.password);
  const passwordStrength = formData.password ? 
    (passwordValidation.isValid ? 'strong' : 
     passwordValidation.errors.length <= 2 ? 'medium' : 'weak') : 'none';

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 'strong': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'weak': return 'text-red-400';
      default: return 'text-slate-500';
    }
  };

  const getPasswordStrengthBadge = () => {
    switch (passwordStrength) {
      case 'strong': return { text: 'Strong', variant: 'default' as const };
      case 'medium': return { text: 'Medium', variant: 'secondary' as const };
      case 'weak': return { text: 'Weak', variant: 'destructive' as const };
      default: return null;
    }
  };

  return (
    <div className="container mx-auto py-12 px-4 flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </CardTitle>
          <CardDescription className="text-slate-400">
            {isSignUp 
              ? 'Sign up to start your learning journey' 
              : 'Sign in to continue your progress'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Social Auth */}
          <div className="space-y-2">
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => setErrors({ general: 'Social authentication not implemented in demo' })}
              disabled={isLoading}
            >
              <Github className="h-4 w-4 mr-2" />
              Continue with GitHub
            </Button>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => setErrors({ general: 'Social authentication not implemented in demo' })}
              disabled={isLoading}
            >
              <Mail className="h-4 w-4 mr-2" />
              Continue with Google
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-800 px-2 text-slate-400">
                Or continue with email
              </span>
            </div>
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="flex items-center gap-2 p-3 bg-red-900/20 border border-red-800 rounded-md">
              <AlertCircle className="h-4 w-4 text-red-400" />
              <span className="text-sm text-red-400">{errors.general}</span>
            </div>
          )}

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-white">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="John Doe"
                  className={`w-full px-3 py-2 bg-slate-900 border rounded-md text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? 'border-red-500' : 'border-slate-700'
                  }`}
                  disabled={isLoading}
                />
                {errors.name && (
                  <div className="flex items-center gap-1 text-xs text-red-400">
                    <X className="h-3 w-3" />
                    {errors.name}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="demo@deepstack.app"
                className={`w-full px-3 py-2 bg-slate-900 border rounded-md text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.email ? 'border-red-500' : 'border-slate-700'
                }`}
                disabled={isLoading}
              />
              {errors.email && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <X className="h-3 w-3" />
                  {errors.email}
                </div>
              )}
              {!errors.email && formData.email && validateEmail(formData.email) && (
                <div className="flex items-center gap-1 text-xs text-green-400">
                  <Check className="h-3 w-3" />
                  Valid email format
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-white">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3 py-2 pr-10 bg-slate-900 border rounded-md text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.password ? 'border-red-500' : 'border-slate-700'
                  }`}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <div className="flex items-center gap-1 text-xs text-red-400">
                  <X className="h-3 w-3" />
                  {errors.password}
                </div>
              )}
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Password strength:</span>
                    {getPasswordStrengthBadge() && (
                      <Badge variant={getPasswordStrengthBadge()!.variant} className="text-xs">
                        {getPasswordStrengthBadge()!.text}
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-1">
                    {[
                      'At least 8 characters',
                      'One uppercase letter',
                      'One lowercase letter',
                      'One number',
                      'One special character'
                    ].map((requirement, index) => {
                      const met = formData.password.length >= 8 && 
                        (index === 0 ? formData.password.length >= 8 :
                         index === 1 ? /[A-Z]/.test(formData.password) :
                         index === 2 ? /[a-z]/.test(formData.password) :
                         index === 3 ? /[0-9]/.test(formData.password) :
                         /[!@#$%^&*(),.?":{}|<>]/.test(formData.password));
                      
                      return (
                        <div key={index} className="flex items-center gap-1 text-xs">
                          {met ? (
                            <Check className="h-3 w-3 text-green-400" />
                          ) : (
                            <X className="h-3 w-3 text-slate-600" />
                          )}
                          <span className={met ? 'text-green-400' : 'text-slate-500'}>
                            {requirement}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {isSignUp && (
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-medium text-white">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3 py-2 bg-slate-900 border rounded-md text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.confirmPassword ? 'border-red-500' : 'border-slate-700'
                  }`}
                  disabled={isLoading}
                />
                {errors.confirmPassword && (
                  <div className="flex items-center gap-1 text-xs text-red-400">
                    <X className="h-3 w-3" />
                    {errors.confirmPassword}
                  </div>
                )}
                {!errors.confirmPassword && formData.confirmPassword && formData.password === formData.confirmPassword && (
                  <div className="flex items-center gap-1 text-xs text-green-400">
                    <Check className="h-3 w-3" />
                    Passwords match
                  </div>
                )}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Please wait...' : (isSignUp ? 'Create Account' : 'Sign In')}
            </Button>
          </form>

          {/* Toggle */}
          <div className="text-center text-sm text-slate-400">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrors({});
                setFormData({ email: '', password: '', confirmPassword: '', name: '' });
              }}
              className="text-blue-400 hover:text-blue-300 underline"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </div>

          <div className="text-center text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-400">
              ← Back to home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
