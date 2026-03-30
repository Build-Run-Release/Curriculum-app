import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Database, Zap, Target, Clock, Users } from 'lucide-react';

const challenges = [
  {
    id: 'auth-mastery',
    title: 'Authentication Mastery',
    description: 'Build a complete authentication system with JWT, OAuth2, and refresh tokens.',
    path: 'security',
    difficulty: 'Advanced',
    estimatedTime: '4 hours',
    completions: 1234,
    tags: ['security', 'jwt', 'oauth']
  },
  {
    id: 'query-optimizer',
    title: 'Query Optimizer Pro',
    description: 'Optimize complex database queries and implement efficient indexing strategies.',
    path: 'database',
    difficulty: 'Intermediate',
    estimatedTime: '3 hours',
    completions: 2156,
    tags: ['database', 'performance', 'sql']
  },
  {
    id: 'real-time-chat',
    title: 'Real-Time Chat System',
    description: 'Build a scalable WebSocket-based chat system with presence detection.',
    path: 'concurrency',
    difficulty: 'Advanced',
    estimatedTime: '5 hours',
    completions: 987,
    tags: ['websockets', 'real-time', 'scalability']
  },
  {
    id: 'bundle-optimizer',
    title: 'Bundle Size Optimizer',
    description: 'Reduce application bundle size through code splitting and tree shaking.',
    path: 'performance',
    difficulty: 'Expert',
    estimatedTime: '6 hours',
    completions: 543,
    tags: ['performance', 'bundling', 'optimization']
  }
];

const pathIcons: Record<string, any> = {
  security: Shield,
  database: Database,
  concurrency: Zap,
  performance: Target
};

export default function ChallengePage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Coding Challenges</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Test your skills with hands-on challenges designed by industry experts. 
          Solve real-world problems in our browser-based IDE.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {challenges.map((challenge) => {
          const Icon = pathIcons[challenge.path];
          return (
            <Card key={challenge.id} className="bg-slate-800 border-slate-700 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-900/30">
                      <Icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{challenge.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-xs">
                        {challenge.path.charAt(0).toUpperCase() + challenge.path.slice(1)} Path
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={challenge.difficulty === 'Expert' ? 'destructive' : 'default'}>
                    {challenge.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-4">{challenge.description}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {challenge.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{challenge.estimatedTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{challenge.completions.toLocaleString()} completed</span>
                  </div>
                </div>

                <Button asChild className="w-full">
                  <Link href={`/challenge/${challenge.id}`}>
                    Start Challenge
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-400 mb-4">Want more challenges?</p>
        <Button variant="outline" asChild>
          <Link href="/learn">Browse All Learning Paths</Link>
        </Button>
      </div>
    </div>
  );
}
