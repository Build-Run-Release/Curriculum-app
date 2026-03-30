import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Shield, Database, Zap, Target, Clock, BookOpen } from 'lucide-react';

// Mock path data
const paths: Record<string, any> = {
  security: {
    id: 'security',
    name: 'security',
    title: 'Security & Identity',
    description: 'Master authentication, authorization, and security best practices for enterprise applications.',
    icon: Shield,
    color: 'blue',
    difficulty: 'Advanced',
    estimatedHours: 280,
    modules: 28,
    topics: ['JWT Authentication', 'OAuth2 Integration', 'RBAC Systems', 'Security Headers', 'Vulnerability Assessment']
  },
  database: {
    id: 'database',
    name: 'database',
    title: 'Database Design & Optimization',
    description: 'Build robust database schemas, optimize queries, and handle data at scale.',
    icon: Database,
    color: 'green',
    difficulty: 'Intermediate',
    estimatedHours: 240,
    modules: 24,
    topics: ['Schema Design', 'Query Optimization', 'Indexing Strategies', 'Transactions', 'Replication']
  },
  concurrency: {
    id: 'concurrency',
    name: 'concurrency',
    title: 'Concurrency & Performance',
    description: 'Master parallel processing, caching strategies, and real-time systems.',
    icon: Zap,
    color: 'purple',
    difficulty: 'Advanced',
    estimatedHours: 220,
    modules: 22,
    topics: ['Async Programming', 'WebSockets', 'Caching', 'Load Balancing', 'Message Queues']
  },
  performance: {
    id: 'performance',
    name: 'performance',
    title: 'Performance & Scalability',
    description: 'Optimize applications for enterprise-grade performance and scalability.',
    icon: Target,
    color: 'orange',
    difficulty: 'Expert',
    estimatedHours: 300,
    modules: 30,
    topics: ['Bundle Optimization', 'Memory Management', 'Profiling', 'CDN Strategies', 'Microservices']
  }
};

interface PageProps {
  params: Promise<{
    path: string;
  }>;
}

export default async function PathPage({ params }: PageProps) {
  const { path: pathSlug } = await params;
  const path = paths[pathSlug];

  if (!path) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Path Not Found</h1>
        <p className="text-slate-400 mb-6">The learning path you're looking for doesn't exist.</p>
        <Button asChild>
          <Link href="/learn">Browse All Paths</Link>
        </Button>
      </div>
    );
  }

  const Icon = path.icon;

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Back Navigation */}
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/learn" className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Paths
        </Link>
      </Button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-4 rounded-xl bg-${path.color}-900/30`}>
            <Icon className={`h-12 w-12 text-${path.color}-400`} />
          </div>
          <div>
            <h1 className="text-4xl font-bold">{path.title}</h1>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant={path.difficulty === 'Expert' ? 'destructive' : 'default'}>
                {path.difficulty}
              </Badge>
              <span className="text-slate-400 text-sm flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {path.estimatedHours} hours
              </span>
              <span className="text-slate-400 text-sm flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                {path.modules} modules
              </span>
            </div>
          </div>
        </div>
        <p className="text-xl text-slate-300 max-w-3xl">{path.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Topics */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>What You'll Learn</CardTitle>
              <CardDescription className="text-slate-400">
                Key topics covered in this learning path
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {path.topics.map((topic: string, index: number) => (
                  <li key={index} className="flex items-center gap-2 text-slate-300">
                    <div className="h-2 w-2 rounded-full bg-blue-400" />
                    {topic}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Modules Preview */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Path Structure</CardTitle>
              <CardDescription className="text-slate-400">
                {path.modules} modules • {path.estimatedHours} hours total
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Array.from({ length: Math.min(5, path.modules) }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-slate-700/50">
                    <div className="h-8 w-8 rounded-full bg-slate-600 flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <span className="text-slate-300">Module {index + 1}: Core Concepts</span>
                  </div>
                ))}
                {path.modules > 5 && (
                  <p className="text-center text-slate-400 text-sm py-2">
                    + {path.modules - 5} more modules
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Start Learning */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Ready to Start?</CardTitle>
              <CardDescription className="text-slate-400">
                Begin your journey in {path.title}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" size="lg">
                Start First Module
              </Button>
              <p className="text-xs text-slate-400 mt-3 text-center">
                Your progress will be automatically saved.
              </p>
            </CardContent>
          </Card>

          {/* Related Challenges */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Practice Challenges</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 text-sm mb-3">
                Apply what you learn with hands-on coding challenges.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/challenge">
                  Browse Challenges
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
