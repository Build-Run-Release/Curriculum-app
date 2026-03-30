'use client';

import { useState, useCallback } from 'react';
import { MonacoSandbox } from '@/components/browser-ide/monaco-sandbox';
import { RealTimeEditor } from '@/components/collaboration/real-time-editor';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Challenge } from '@/lib/types';
import { useUser } from '@/hooks/use-user';
import { toast } from 'sonner';

interface ChallengeIDEProps {
  challenge: Challenge;
}

interface PerformanceMetrics {
  bundleSize: number;
  executionTime: number;
  memoryUsage: number;
  securityIssues: string[];
}

export function ChallengeIDE({ challenge }: ChallengeIDEProps) {
  const [code, setCode] = useState(challenge.content?.starterCode || '');
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    bundleSize: 0,
    executionTime: 0,
    memoryUsage: 0,
    securityIssues: [],
  });
  const [isCollaborating, setIsCollaborating] = useState(false);
  const [activeTab, setActiveTab] = useState('solo');
  const { user } = useUser();

  const handleCodeChange = useCallback((newCode: string) => {
    setCode(newCode);
  }, []);

  const handlePerformanceMetrics = useCallback((newMetrics: PerformanceMetrics) => {
    setMetrics(newMetrics);
    
    // Check performance budget
    if (challenge.maxBundleSize && newMetrics.bundleSize > challenge.maxBundleSize) {
      toast.warning(`Bundle size exceeds limit: ${newMetrics.bundleSize}KB > ${challenge.maxBundleSize}KB`);
    }
    
    if (challenge.maxExecutionTime && newMetrics.executionTime > challenge.maxExecutionTime) {
      toast.warning(`Execution time exceeds limit: ${newMetrics.executionTime}ms > ${challenge.maxExecutionTime}ms`);
    }
  }, [challenge]);

  const handleSubmit = useCallback(async () => {
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          challengeId: challenge.id,
          code,
          bundleSize: metrics.bundleSize,
          execTime: metrics.executionTime,
          securityIssues: metrics.securityIssues,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Solution submitted successfully!');
        
        // Check if badges were earned
        if (result.badges?.length > 0) {
          const badgeNames = result.badges.map((b: any) => b.name).join(', ');
          toast.success(`Badges earned: ${badgeNames}`);
        }
      } else {
        toast.error(result.error || 'Submission failed');
      }
    } catch (error) {
      toast.error('Failed to submit solution');
    }
  }, [challenge.id, code, metrics]);

  const startCollaboration = useCallback(() => {
    setIsCollaborating(true);
    setActiveTab('collaborative');
    toast.info('Collaboration session started');
  }, []);

  const isOptimized = () => {
    const bundleOk = !challenge.maxBundleSize || metrics.bundleSize <= challenge.maxBundleSize;
    const execOk = !challenge.maxExecutionTime || metrics.executionTime <= challenge.maxExecutionTime;
    const securityOk = metrics.securityIssues.length === 0;
    
    return bundleOk && execOk && securityOk;
  };

  const getPerformanceStatus = () => {
    if (isOptimized()) return 'good';
    
    const bundleOk = !challenge.maxBundleSize || metrics.bundleSize <= challenge.maxBundleSize;
    const execOk = !challenge.maxExecutionTime || metrics.executionTime <= challenge.maxExecutionTime;
    const securityOk = metrics.securityIssues.length === 0;
    
    if (!securityOk) return 'critical';
    if (!bundleOk || !execOk) return 'warning';
    return 'good';
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-muted">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">{challenge.title}</h1>
          <Badge variant={getPerformanceStatus() === 'good' ? 'default' : 'destructive'}>
            {getPerformanceStatus() === 'good' ? '✓ Within Budget' : '⚠ Exceeds Budget'}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {user && (
            <Button
              variant="outline"
              onClick={startCollaboration}
              disabled={isCollaborating}
            >
              👥 Collaborate
            </Button>
          )}
          
          <Button onClick={handleSubmit} disabled={!user}>
            🚀 Submit Solution
          </Button>
        </div>
      </div>

      {/* Performance Metrics Bar */}
      <div className="flex items-center gap-4 p-3 border-b bg-background">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Bundle:</span>
          <span className={`text-sm font-mono ${
            metrics.bundleSize > (challenge.maxBundleSize || Infinity) ? 'text-red-500' : 'text-green-500'
          }`}>
            {metrics.bundleSize}KB
          </span>
          {challenge.maxBundleSize && (
            <span className="text-xs text-muted-foreground">
              / {challenge.maxBundleSize}KB
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Time:</span>
          <span className={`text-sm font-mono ${
            metrics.executionTime > (challenge.maxExecutionTime || Infinity) ? 'text-red-500' : 'text-green-500'
          }`}>
            {metrics.executionTime}ms
          </span>
          {challenge.maxExecutionTime && (
            <span className="text-xs text-muted-foreground">
              / {challenge.maxExecutionTime}ms
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Security:</span>
          <span className={`text-sm font-mono ${
            metrics.securityIssues.length > 0 ? 'text-red-500' : 'text-green-500'
          }`}>
            {metrics.securityIssues.length} issues
          </span>
        </div>
      </div>

      {/* IDE Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="solo">Solo Coding</TabsTrigger>
          <TabsTrigger value="collaborative" disabled={!isCollaborating}>
            Pair Programming
          </TabsTrigger>
        </TabsList>

        <TabsContent value="solo" className="flex-1 m-0">
          <MonacoSandbox
            initialCode={code}
            onCodeChange={handleCodeChange}
            onPerformanceMetrics={handlePerformanceMetrics}
          />
        </TabsContent>

        <TabsContent value="collaborative" className="flex-1 m-0">
          {isCollaborating && user ? (
            <RealTimeEditor
              documentId={`challenge-${challenge.id}`}
              initialCode={code}
              language="typescript"
              user={user}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">
                Start a collaboration session to enable pair programming
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
