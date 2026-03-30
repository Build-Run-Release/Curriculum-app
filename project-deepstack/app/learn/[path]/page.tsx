import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Shield, Database, Zap, Target, Clock, BookOpen } from 'lucide-react';

// Mock path data with detailed modules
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
    modulesList: [
      { id: 1, title: 'Authentication Fundamentals', duration: '10 hours', topics: ['Password Hashing', 'Session Management', 'Token-Based Auth'] },
      { id: 2, title: 'JWT Implementation', duration: '12 hours', topics: ['Token Structure', 'Signing & Verification', 'Refresh Tokens'] },
      { id: 3, title: 'OAuth2 & Social Login', duration: '10 hours', topics: ['OAuth2 Flows', 'Google/GitHub Integration', 'OpenID Connect'] },
      { id: 4, title: 'Role-Based Access Control', duration: '10 hours', topics: ['RBAC Design', 'Permission Hierarchies', 'Dynamic Roles'] },
      { id: 5, title: 'API Security', duration: '12 hours', topics: ['Rate Limiting', 'CORS', 'API Keys', 'Request Validation'] },
    ],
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
    modulesList: [
      { id: 1, title: 'Relational Database Design', duration: '8 hours', topics: ['Normalization', 'Relationships', 'Constraints', 'ER Diagrams'] },
      { id: 2, title: 'SQL Mastery', duration: '12 hours', topics: ['Complex Queries', 'Joins', 'Subqueries', 'Window Functions'] },
      { id: 3, title: 'Query Optimization', duration: '10 hours', topics: ['Execution Plans', 'Indexing', 'Query Refactoring', 'Profiling'] },
      { id: 4, title: 'Transactions & Concurrency', duration: '8 hours', topics: ['ACID Properties', 'Isolation Levels', 'Deadlocks', 'Optimistic Locking'] },
      { id: 5, title: 'Database Scaling', duration: '10 hours', topics: ['Read Replicas', 'Sharding', 'Connection Pooling', 'Caching'] },
    ],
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
    modulesList: [
      { id: 1, title: 'Async Programming', duration: '10 hours', topics: ['Promises', 'Async/Await', 'Event Loop', 'Error Handling'] },
      { id: 2, title: 'WebSocket Fundamentals', duration: '8 hours', topics: ['Handshake', 'Real-time Events', 'Socket.io', 'Scaling WebSockets'] },
      { id: 3, title: 'Caching Strategies', duration: '10 hours', topics: ['Redis', 'Cache Invalidation', 'TTL', 'Distributed Caching'] },
      { id: 4, title: 'Background Jobs', duration: '10 hours', topics: ['Job Queues', 'Bull/Agenda', 'Scheduling', 'Retry Logic'] },
      { id: 5, title: 'Load Balancing', duration: '8 hours', topics: ['Reverse Proxies', 'Sticky Sessions', 'Health Checks', 'Circuit Breakers'] },
    ],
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
    modulesList: [
      { id: 1, title: 'Frontend Optimization', duration: '12 hours', topics: ['Code Splitting', 'Lazy Loading', 'Bundle Analysis', 'Tree Shaking'] },
      { id: 2, title: 'Backend Performance', duration: '12 hours', topics: ['Profiling', 'Memory Leaks', 'Event Loop', 'Clustering'] },
      { id: 3, title: 'Database Performance', duration: '10 hours', topics: ['Indexing', 'Query Optimization', 'N+1 Problem', 'Batching'] },
      { id: 4, title: 'CDN & Edge Computing', duration: '10 hours', topics: ['CDN Setup', 'Edge Functions', 'Global Distribution', 'Geo-Routing'] },
      { id: 5, title: 'Microservices Architecture', duration: '14 hours', topics: ['Service Discovery', 'API Gateway', 'Inter-service Comm', 'Saga Pattern'] },
    ],
    topics: ['Bundle Optimization', 'Memory Management', 'Profiling', 'CDN Strategies', 'Microservices']
  }
};

interface PageProps {
  params: Promise<{ path: string; }>;
}

export default async function PathPage({ params }: PageProps) {
  const { path: pathSlug } = await params;
  const path = paths[pathSlug];
  
  if (!path) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Path Not Found</h1>
        <p className="text-slate-400 mb-6">The learning path you&apos;re looking for doesn&apos;t exist.</p>
        <Button asChild>
          <Link href="/learn">Browse All Paths</Link>
        </Button>
      </div>
    );
  }

  const Icon = path.icon;

  return (
    <div className="container mx-auto py-8 px-4">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/learn" className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Paths
        </Link>
      </Button>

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
                {path.modulesList.length} modules
              </span>
            </div>
          </div>
        </div>
        <p className="text-xl text-slate-300 max-w-3xl">{path.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
        {/* Modules List */}
          <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
            <CardHeader>
              <CardTitle>Course Modules</CardTitle>
              <CardDescription className="text-slate-400">
                {path.modulesList.length} modules • Progressive learning path
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {path.modulesList.map((module: any, index: number) => (
                  <div key={module.id} className="flex items-start gap-4 p-4 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors">
                    <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {module.id}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-white">{module.title}</h3>
                        <span className="text-xs text-slate-400">{module.duration}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {module.topics.map((topic: string, i: number) => (
                          <span key={i} className="text-xs bg-slate-600 px-2 py-1 rounded text-slate-300">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
