'use client';

import { React, ReactNode } from 'react';
import { useUser } from '@/hooks/use-user';
import { Button } from '@/components/ui/button';
import { Lock, Crown, Sparkles } from 'lucide-react';

interface TieredAccessProps {
  children: ReactNode;
  requiredTier?: 'FREE' | 'PRO_ACCELERATOR' | 'ARCHITECT_MASTERY';
  fallback?: ReactNode;
  className?: string;
}

const tierConfig = {
  FREE: {
    name: 'Free',
    icon: Lock,
    color: 'text-gray-500',
    bgColor: 'bg-gray-100',
    description: 'Basic access to introductory modules'
  },
  PRO_ACCELERATOR: {
    name: 'Pro Accelerator',
    icon: Crown,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
    description: 'Full access to standard learning paths'
  },
  ARCHITECT_MASTERY: {
    name: 'Architect Mastery',
    icon: Sparkles,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
    description: 'Advanced projects + priority support'
  }
};

export function withTieredAccess<P extends object>(
  Component: React.ComponentType<P>,
  requiredTier: 'FREE' | 'PRO_ACCELERATOR' | 'ARCHITECT_MASTERY' = 'FREE'
) {
  return function TieredComponent(props: P) {
    const { user, loading } = useUser();
    
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[200px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      );
    }
    
    if (!user) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
          <Lock className="h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Authentication Required</h3>
          <p className="text-gray-600 mb-6 text-center max-w-md">
            Please sign in to access this content
          </p>
          <Button onClick={() => window.location.href = '/login'}>
            Sign In
          </Button>
        </div>
      );
    }
    
    const userTier = user.tier || 'FREE';
    const tierHierarchy = ['FREE', 'PRO_ACCELERATOR', 'ARCHITECT_MASTERY'];
    const userTierLevel = tierHierarchy.indexOf(userTier);
    const requiredTierLevel = tierHierarchy.indexOf(requiredTier);
    
    if (userTierLevel < requiredTierLevel) {
      const config = tierConfig[requiredTier];
      const Icon = config.icon;
      
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
          <div className={`p-4 rounded-full ${config.bgColor} mb-6`}>
            <Icon className={`h-8 w-8 ${config.color}`} />
          </div>
          <h3 className="text-2xl font-bold mb-2">{config.name} Required</h3>
          <p className="text-gray-600 mb-6 text-center max-w-md">
            {config.description}
          </p>
          <div className="space-y-3 w-full max-w-sm">
            <Button 
              className="w-full" 
              onClick={() => window.location.href = '/pricing'}
            >
              Upgrade to {config.name}
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => window.history.back()}
            >
              Go Back
            </Button>
          </div>
        </div>
      );
    }
    
    return <Component {...props} />;
  };
}

// Hook for checking tier access
export function useTierAccess(requiredTier: 'FREE' | 'PRO_ACCELERATOR' | 'ARCHITECT_MASTERY') {
  const { user, loading } = useUser();
  
  if (loading) return { hasAccess: false, loading: true };
  if (!user) return { hasAccess: false, loading: false };
  
  const tierHierarchy = ['FREE', 'PRO_ACCELERATOR', 'ARCHITECT_MASTERY'];
  const userTierLevel = tierHierarchy.indexOf(user.tier || 'FREE');
  const requiredTierLevel = tierHierarchy.indexOf(requiredTier);
  
  return {
    hasAccess: userTierLevel >= requiredTierLevel,
    loading: false,
    userTier: user.tier || 'FREE',
    canUpgrade: userTierLevel < requiredTierLevel
  };
}
