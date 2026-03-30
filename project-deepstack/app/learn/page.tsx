import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Database, Zap, Target } from 'lucide-react';

const paths = [
  {
    id: 'security',
    name: 'Security & Identity',
    description: 'Master authentication, authorization, and security best practices',
    icon: Shield,
    color: 'blue',
    difficulty: 'Advanced',
    modules: 28
  },
  {
    id: 'database',
    name: 'Database Design',
    description: 'Build robust database schemas and optimize queries',
    icon: Database,
    color: 'green',
    difficulty: 'Intermediate',
    modules: 24
  },
  {
    id: 'concurrency',
    name: 'Concurrency & Performance',
    description: 'Master parallel processing and real-time systems',
    icon: Zap,
    color: 'purple',
    difficulty: 'Advanced',
    modules: 22
  },
  {
    id: 'performance',
    name: 'Performance & Scalability',
    description: 'Optimize applications for enterprise-grade performance',
    icon: Target,
    color: 'orange',
    difficulty: 'Expert',
    modules: 30
  }
];

export default function LearnPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Learning Paths</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Choose your path to mastery. Each path contains 24-30 weeks of curated challenges 
          designed to take you from beginner to expert.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {paths.map((path) => {
          const Icon = path.icon;
          return (
            <Card key={path.id} className="hover:shadow-lg transition-shadow bg-slate-800 border-slate-700">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-${path.color}-900/30`}>
                    <Icon className={`h-8 w-8 text-${path.color}-400`} />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{path.name}</CardTitle>
                    <CardDescription className="text-slate-400">
                      {path.difficulty} • {path.modules} weeks
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-6">{path.description}</p>
                <Button asChild className="w-full">
                  <Link href={`/learn/${path.id}`}>
                    Start Learning
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
