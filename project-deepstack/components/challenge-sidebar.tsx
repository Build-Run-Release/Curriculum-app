import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Challenge } from '@/lib/types';
import { Clock, Zap, Shield, Users } from 'lucide-react';

interface ChallengeSidebarProps {
  challenge: Challenge;
}

export function ChallengeSidebar({ challenge }: ChallengeSidebarProps) {
  return (
    <div className="w-80 border-r bg-muted/30 p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{challenge.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-sm font-medium mb-2">Difficulty</div>
            <Badge variant={challenge.difficulty === 'advanced' ? 'destructive' : 'default'}>
              {challenge.difficulty}
            </Badge>
          </div>
          
          <div>
            <div className="text-sm font-medium mb-2">Tags</div>
            <div className="flex flex-wrap gap-1">
              {challenge.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-medium mb-2">Requirements</div>
            <div className="space-y-2 text-sm">
              {challenge.maxBundleSize && (
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-blue-500" />
                  <span>Bundle: ≤{challenge.maxBundleSize}KB</span>
                </div>
              )}
              {challenge.maxExecutionTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-green-500" />
                  <span>Time: ≤{challenge.maxExecutionTime}ms</span>
                </div>
              )}
              {challenge.securityLevel && (
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-red-500" />
                  <span>Security: {challenge.securityLevel}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="text-sm font-medium mb-2">Description</div>
            <p className="text-sm text-muted-foreground">
              {challenge.description}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Resources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start">
            📚 Documentation
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start">
            💡 Hints
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start">
            👥 Discuss
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Community</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Completed by</span>
            <span className="font-medium">1,247</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Avg Score</span>
            <span className="font-medium">87%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Time to Complete</span>
            <span className="font-medium">2.5h</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
