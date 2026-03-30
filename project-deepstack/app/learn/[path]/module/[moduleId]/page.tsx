import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Play, Video, Terminal, Code, Clock, BookOpen, CheckCircle } from 'lucide-react';

// Mock module data - in real app this would come from database
const modulesData: Record<string, Record<string, any>> = {
  security: {
    1: {
      id: 1,
      title: 'Authentication Fundamentals',
      duration: '10 hours',
      description: 'Master the fundamentals of authentication including password hashing, session management, and token-based authentication.',
      topics: ['Password Hashing', 'Session Management', 'Token-Based Auth'],
      difficulty: 'Intermediate',
      lessons: [
        {
          id: '1.1',
          title: 'Password Security & Hashing',
          type: 'video',
          duration: '45 min',
          description: 'Understanding password vulnerabilities, bcrypt, scrypt, and Argon2',
          completed: false,
          progress: 0
        },
        {
          id: '1.2',
          title: 'Session Management Deep Dive',
          type: 'interactive',
          duration: '60 min',
          description: 'Cookie-based sessions, session fixation, and secure session handling',
          completed: false,
          progress: 0
        },
        {
          id: '1.3',
          title: 'Token-Based Authentication',
          type: 'lab',
          duration: '75 min',
          description: 'JWT implementation, refresh tokens, and token validation',
          completed: false,
          progress: 0
        }
      ]
    },
    2: {
      id: 2,
      title: 'JWT Implementation',
      duration: '12 hours',
      description: 'Deep dive into JSON Web Tokens, their structure, implementation, and security considerations.',
      topics: ['Token Structure', 'Signing & Verification', 'Refresh Tokens'],
      difficulty: 'Advanced',
      lessons: [
        {
          id: '2.1',
          title: 'JWT Structure & Claims',
          type: 'video',
          duration: '50 min',
          description: 'Deep dive into JWT header, payload, and signature structure',
          completed: false,
          progress: 0
        }
      ]
    }
  },
  database: {
    1: {
      id: 1,
      title: 'Relational Database Design',
      duration: '8 hours',
      description: 'Learn database normalization, relationships, constraints, and ER diagram design.',
      topics: ['Normalization', 'Relationships', 'Constraints', 'ER Diagrams'],
      difficulty: 'Intermediate',
      lessons: [
        {
          id: 'db.1.1',
          title: 'Database Normalization',
          type: 'video',
          duration: '60 min',
          description: '1NF, 2NF, 3NF, BCNF and when to denormalize',
          completed: false,
          progress: 0
        }
      ]
    }
  },
  concurrency: {
    1: {
      id: 1,
      title: 'Async Programming',
      duration: '10 hours',
      description: 'Master asynchronous programming patterns, promises, and the JavaScript event loop.',
      topics: ['Promises', 'Async/Await', 'Event Loop', 'Error Handling'],
      difficulty: 'Advanced',
      lessons: [
        {
          id: 'async.1.1',
          title: 'Mastering the Event Loop',
          type: 'video',
          duration: '55 min',
          description: 'Understanding JavaScript event loop, microtasks, and macrotasks',
          completed: false,
          progress: 0
        }
      ]
    }
  },
  performance: {
    1: {
      id: 1,
      title: 'Frontend Optimization',
      duration: '12 hours',
      description: 'Learn code splitting, lazy loading, bundle analysis, and tree shaking techniques.',
      topics: ['Code Splitting', 'Lazy Loading', 'Bundle Analysis', 'Tree Shaking'],
      difficulty: 'Expert',
      lessons: [
        {
          id: 'perf.1.1',
          title: 'Advanced Code Splitting',
          type: 'interactive',
          duration: '70 min',
          description: 'Dynamic imports, route-based splitting, and component-level splitting',
          completed: false,
          progress: 0
        }
      ]
    }
  }
};

interface PageProps {
  params: Promise<{ path: string; module: string; }>;
}

export default async function ModulePage({ params }: PageProps) {
  const { path: pathSlug, module: moduleId } = await params;
  const pathModules = modulesData[pathSlug];
  const module = pathModules?.[moduleId];
  
  if (!module) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Module Not Found</h1>
        <p className="text-slate-400 mb-6">The module you&apos;re looking for doesn&apos;t exist.</p>
        <Button asChild>
          <Link href={`/learn/${pathSlug}`}>Back to Path</Link>
        </Button>
      </div>
    );
  }

  const completedLessons = module.lessons.filter((lesson: any) => lesson.completed).length;
  const totalLessons = module.lessons.length;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  return (
    <div className="container mx-auto py-8 px-4">
      <Button variant="ghost" asChild className="mb-6">
        <Link href={`/learn/${pathSlug}`} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to {pathSlug.charAt(0).toUpperCase() + pathSlug.slice(1)} Path
        </Link>
      </Button>

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
            {module.id}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{module.title}</h1>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {module.duration}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                {totalLessons} lessons
              </span>
              <Badge variant="outline">{module.difficulty}</Badge>
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-white">Module Progress</span>
            <span className="text-sm text-slate-400">{completedLessons}/{totalLessons} completed</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <p className="text-lg text-slate-300">{module.description}</p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {module.topics.map((topic: string, i: number) => (
            <Badge key={i} variant="secondary" className="text-xs">
              {topic}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle>Module Lessons</CardTitle>
            <CardDescription>
              Complete these lessons to master the module content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {module.lessons.map((lesson: any, index: number) => (
                <div key={lesson.id} className="flex items-center gap-4 p-4 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors">
                  <div className="flex-shrink-0">
                    {lesson.completed ? (
                      <div className="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-slate-600 flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {lesson.type === 'video' && <Video className="h-4 w-4 text-red-400" />}
                      {lesson.type === 'interactive' && <Terminal className="h-4 w-4 text-green-400" />}
                      {lesson.type === 'lab' && <Code className="h-4 w-4 text-blue-400" />}
                      <h3 className="font-semibold text-white">{lesson.title}</h3>
                      {lesson.completed && (
                        <Badge variant="default" className="text-xs">Completed</Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-400 mb-2">{lesson.description}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {lesson.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        {lesson.type === 'video' ? 'Video' : 
                         lesson.type === 'interactive' ? 'Interactive' : 'Lab'}
                      </span>
                    </div>
                  </div>
                  
                  <Button asChild size="sm">
                    <Link href={`/learn/${pathSlug}/module/${moduleId}/lesson/${lesson.id}`}>
                      {lesson.completed ? 'Review' : <><Play className="h-4 w-4 mr-2" />Start}
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {completedLessons === totalLessons && (
          <Card className="bg-slate-800 border-slate-700 border-green-900/50">
            <CardHeader>
              <CardTitle className="text-green-400">Module Completed! 🎉</CardTitle>
              <CardDescription>
                Congratulations! You&apos;ve completed all lessons in this module.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button asChild variant="outline">
                  <Link href={`/learn/${pathSlug}`}>Back to Path</Link>
                </Button>
                <Button asChild>
                  <Link href={`/learn/${pathSlug}/module/${parseInt(moduleId) + 1}`}>
                    Next Module →
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
