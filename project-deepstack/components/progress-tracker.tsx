import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, Target, Clock } from 'lucide-react';

interface ProgressTrackerProps {
  pathId: string;
}

export function ProgressTracker({ pathId }: ProgressTrackerProps) {
  // Mock progress data
  const progress = {
    completed: 2,
    total: 4,
    timeSpent: 12,
    averageScore: 85,
    nextChallenge: 'Self-Healing Worker'
  };

  const completionPercentage = (progress.completed / progress.total) * 100;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Completion</span>
              <span>{progress.completed}/{progress.total}</span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{progress.timeSpent}h spent</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-muted-foreground" />
              <span>{progress.averageScore}% avg</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Next Up</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {progress.nextChallenge}
          </p>
          <div className="mt-2">
            <Progress value={75} className="h-1" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                🏆
              </div>
              <div>
                <div className="text-sm font-medium">Security Master</div>
                <div className="text-xs text-muted-foreground">Completed Fort Knox Auth</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                ⚡
              </div>
              <div>
                <div className="text-sm font-medium">Query Optimizer</div>
                <div className="text-xs text-muted-foreground">Sub-100ms queries</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
