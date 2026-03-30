import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Users, Star } from 'lucide-react';
import { Path } from '@/lib/types';

interface PathOverviewProps {
  path: Path;
}

export function PathOverview({ path }: PathOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <div className="text-4xl">{path.icon}</div>
        <div>
          <h1 className="text-3xl font-bold">{path.title}</h1>
          <p className="text-muted-foreground">{path.description}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Duration</span>
            </div>
            <div className="text-2xl font-bold">{path.estimatedHours}h</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Difficulty</span>
            </div>
            <Badge variant={path.difficulty === 'advanced' ? 'destructive' : 'default'}>
              {path.difficulty}
            </Badge>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Mastery Level</span>
            </div>
            <div className="text-2xl font-bold">0/5</div>
          </CardContent>
        </Card>
      </div>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>About This Path</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Master {path.title.toLowerCase()} through hands-on challenges that teach 
            enterprise-grade concepts and best practices. Each challenge is designed 
            to push your skills to the next level.
          </p>
        </CardContent>
      </Card>

      {/* Start Button */}
      <Button size="lg" className="w-full">
        Start Learning Path
      </Button>
    </div>
  );
}
