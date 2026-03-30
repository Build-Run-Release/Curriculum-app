import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ChallengeIDE } from '@/components/challenge-ide';
import { ChallengeSidebar } from '@/components/challenge-sidebar';
import { PerformanceTracker } from '@/components/performance-tracker';
import { SecurityLinter } from '@/components/security-linter';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { getChallengeById } from '@/lib/challenges';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function ChallengePage({ params }: PageProps) {
  const challenge = await getChallengeById(params.id);
  
  if (!challenge) {
    notFound();
  }

  return (
    <div className="flex h-screen">
      <Suspense fallback={<LoadingSpinner />}>
        <ChallengeSidebar challenge={challenge} />
        
        <div className="flex-1 flex flex-col">
          <ChallengeIDE challenge={challenge} />
        </div>
        
        <div className="w-80 border-l bg-muted">
          <PerformanceTracker challenge={challenge} />
          <SecurityLinter challenge={challenge} />
        </div>
      </Suspense>
    </div>
  );
}
