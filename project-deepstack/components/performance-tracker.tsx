import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Challenge } from '@/lib/types';
import { Zap, Clock, Shield, AlertTriangle } from 'lucide-react';

interface PerformanceTrackerProps {
  challenge: Challenge;
}

export function PerformanceTracker({ challenge }: PerformanceTrackerProps) {
  // Mock performance data
  const currentMetrics = {
    bundleSize: 12.5, // KB
    executionTime: 85, // ms
    securityIssues: 1,
    optimizationScore: 92,
  };

  const bundleStatus = currentMetrics.bundleSize <= (challenge.maxBundleSize || Infinity) ? 'good' : 'warning';
  const timeStatus = currentMetrics.executionTime <= (challenge.maxExecutionTime || Infinity) ? 'good' : 'warning';
  const securityStatus = currentMetrics.securityIssues === 0 ? 'good' : 'critical';

  const getBudgetStatus = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Performance Budget
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Bundle Size</span>
              <span className={`text-sm font-mono ${getBudgetStatus(bundleStatus)}`}>
                {currentMetrics.bundleSize}KB
              </span>
            </div>
            {challenge.maxBundleSize && (
              <div className="text-xs text-muted-foreground mb-1">
                Limit: {challenge.maxBundleSize}KB
              </div>
            )}
            <Progress 
              value={Math.min((currentMetrics.bundleSize / (challenge.maxBundleSize || 20)) * 100, 100)} 
              className="h-2"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Execution Time</span>
              <span className={`text-sm font-mono ${getBudgetStatus(timeStatus)}`}>
                {currentMetrics.executionTime}ms
              </span>
            </div>
            {challenge.maxExecutionTime && (
              <div className="text-xs text-muted-foreground mb-1">
                Limit: {challenge.maxExecutionTime}ms
              </div>
            )}
            <Progress 
              value={Math.min((currentMetrics.executionTime / (challenge.maxExecutionTime || 200)) * 100, 100)} 
              className="h-2"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Security Score</span>
              <span className={`text-sm font-mono ${getBudgetStatus(securityStatus)}`}>
                {100 - (currentMetrics.securityIssues * 25)}%
              </span>
            </div>
            <Progress 
              value={100 - (currentMetrics.securityIssues * 25)} 
              className="h-2"
            />
          </div>

          <div className="pt-2 border-t">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Overall Score</span>
              <Badge variant={currentMetrics.optimizationScore > 80 ? 'default' : 'destructive'}>
                {currentMetrics.optimizationScore}%
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentMetrics.securityIssues > 0 ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span>{currentMetrics.securityIssues} issues found</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Review the security linter for details
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <Shield className="h-4 w-4" />
              <span>No security issues detected</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Optimization Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
              <div className="font-medium text-blue-800 dark:text-blue-200">
                Bundle Optimization
              </div>
              <div className="text-blue-700 dark:text-blue-300">
                Use dynamic imports to reduce initial bundle size
              </div>
            </div>
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded">
              <div className="font-medium text-green-800 dark:text-green-200">
                Performance Tips
              </div>
              <div className="text-green-700 dark:text-green-300">
                Optimize algorithms and reduce unnecessary computations
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
