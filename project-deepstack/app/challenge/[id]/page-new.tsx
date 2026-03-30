import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Play, Code, Terminal, Clock, Users, CheckCircle, AlertCircle, BookOpen, Award } from 'lucide-react';

// Mock challenge data - in real app this would come from database
const challengesData: Record<string, any> = {
  'auth-mastery': {
    id: 'auth-mastery',
    title: 'Authentication Mastery',
    description: 'Build a complete authentication system with JWT, OAuth2, and refresh tokens. You\'ll implement secure password hashing, session management, and token-based authentication from scratch.',
    path: 'security',
    difficulty: 'Advanced',
    estimatedTime: '4 hours',
    completions: 1234,
    tags: ['security', 'jwt', 'oauth'],
    objectives: [
      'Implement secure password hashing with bcrypt',
      'Create JWT-based authentication system',
      'Add OAuth2 integration with GitHub',
      'Build refresh token mechanism',
      'Implement proper session management'
    ],
    starterCode: `// Authentication Challenge Starter
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

// TODO: Implement secure password hashing
// TODO: Create JWT token generation
// TODO: Build authentication middleware
// TODO: Add refresh token logic

app.post('/register', async (req, res) => {
  // Your code here
});

app.post('/login', async (req, res) => {
  // Your code here
});

app.post('/refresh', async (req, res) => {
  // Your code here
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(\`Auth server running on port \${PORT}\`);
});`
  }
};

interface PageProps {
  params: Promise<{ id: string; }>;
}

export default async function ChallengeDetailPage({ params }: PageProps) {
  const { id: challengeId } = await params;
  const challenge = challengesData[challengeId];
  
  if (!challenge) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Challenge Not Found</h1>
        <p className="text-slate-400 mb-6">The challenge you&apos;re looking for doesn&apos;t exist.</p>
        <Button asChild>
          <Link href="/challenge">Back to Challenges</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/challenge" className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Challenges
        </Link>
      </Button>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">{challenge.title}</CardTitle>
            <Badge variant={challenge.difficulty === 'Expert' ? 'destructive' : 'default'}>
              {challenge.difficulty}
            </Badge>
          </div>
          <CardDescription className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {challenge.estimatedTime}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {challenge.completions.toLocaleString()} completed
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-300 mb-4">{challenge.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {challenge.tags.map((tag: string, i: number) => (
              <Badge key={i} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Learning Objectives</h4>
            <ul className="space-y-2">
              {challenge.objectives.map((objective: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-white mb-3">Starter Code</h4>
            <pre className="bg-slate-900 p-4 rounded-lg overflow-x-auto max-h-96">
              <code className="text-sm text-slate-300 font-mono">{challenge.starterCode}</code>
            </pre>
            <div className="mt-4 flex gap-2">
              <Button className="flex-1">
                <Play className="h-4 w-4 mr-2" />
                Start Challenge
              </Button>
              <Button variant="outline">
                <Terminal className="h-4 w-4 mr-2" />
                Open in IDE
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
