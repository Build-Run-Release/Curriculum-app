import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Play, Video, Terminal, Code, Clock, CheckCircle, FileText, AlertCircle } from 'lucide-react';

// Mock lesson content - in real app this would come from database
const lessonsData: Record<string, Record<string, any>> = {
  security: {
    '1': {
      '1.1': {
        id: '1.1',
        title: 'Password Security & Hashing',
        type: 'video',
        duration: '45 min',
        description: 'Understanding password vulnerabilities, bcrypt, scrypt, and Argon2',
        objectives: [
          'Understand why plain text passwords are dangerous',
          'Learn password hashing algorithms (MD5, SHA, bcrypt, scrypt, Argon2)',
          'Implement secure password storage in Node.js',
          'Handle password reset flows securely'
        ],
        codeExample: `// Secure password hashing with bcrypt
const bcrypt = require('bcrypt');
const saltRounds = 12;

async function hashPassword(password) {
  return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

// Usage
const hashedPassword = await hashPassword('userPassword123');
const isValid = await verifyPassword('userPassword123', hashedPassword);`,
        exercises: [
          'Implement a user registration system with bcrypt',
          'Create a password strength validator',
          'Build a secure password reset flow',
          'Compare different hashing algorithms performance'
        ],
        resources: [
          { title: 'OWASP Password Storage Cheat Sheet', url: '#' },
          { title: 'bcrypt Documentation', url: '#' },
          { title: 'Password Security Best Practices', url: '#' }
        ]
      },
      '1.2': {
        id: '1.2',
        title: 'Session Management Deep Dive',
        type: 'interactive',
        duration: '60 min',
        description: 'Cookie-based sessions, session fixation, and secure session handling',
        objectives: [
          'Understand HTTP cookies and session mechanics',
          'Implement secure cookie configuration',
          'Prevent session fixation attacks',
          'Handle session expiration and cleanup'
        ],
        codeExample: `// Secure session configuration in Express
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production', // HTTPS only
    httpOnly: true, // Prevent XSS
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'strict' // CSRF protection
  }
}));`,
        exercises: [
          'Configure secure session middleware',
          'Implement session regeneration on login',
          'Create session cleanup middleware',
          'Test session fixation vulnerabilities'
        ],
        resources: [
          { title: 'Express Session Documentation', url: '#' },
          { title: 'Cookie Security Guide', url: '#' }
        ]
      }
    }
  }
};

interface PageProps {
  params: Promise<{ path: string; module: string; lesson: string; }>;
}

export default async function LessonPage({ params }: PageProps) {
  const { path: pathSlug, module: moduleId, lesson: lessonId } = await params;
  const pathLessons = lessonsData[pathSlug];
  const moduleLessons = pathLessons?.[moduleId];
  const lesson = moduleLessons?.[lessonId];
  
  if (!lesson) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-2xl font-bold mb-4">Lesson Not Found</h1>
        <p className="text-slate-400 mb-6">The lesson you&apos;re looking for doesn&apos;t exist.</p>
        <Button asChild>
          <Link href={`/learn/${pathSlug}/module/${moduleId}`}>Back to Module</Link>
        </Button>
      </div>
    );
  }

  const getTypeIcon = () => {
    switch (lesson.type) {
      case 'video': return <Video className="h-5 w-5 text-red-400" />;
      case 'interactive': return <Terminal className="h-5 w-5 text-green-400" />;
      case 'lab': return <Code className="h-5 w-5 text-blue-400" />;
      default: return <FileText className="h-5 w-5 text-slate-400" />;
    }
  };

  const getTypeLabel = () => {
    switch (lesson.type) {
      case 'video': return 'Video Lesson';
      case 'interactive': return 'Interactive Tutorial';
      case 'lab': return 'Hands-on Lab';
      default: return 'Lesson';
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <Button variant="ghost" asChild className="mb-6">
        <Link href={`/learn/${pathSlug}/module/${moduleId}`} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Module
        </Link>
      </Button>

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          {getTypeIcon()}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-3xl font-bold">{lesson.title}</h1>
              <Badge variant="outline">{getTypeLabel()}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {lesson.duration}
              </span>
              <span>{pathSlug.charAt(0).toUpperCase() + pathSlug.slice(1)} • Module {moduleId}</span>
            </div>
          </div>
        </div>
        
        <p className="text-lg text-slate-300 mb-6">{lesson.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Learning Objectives */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Learning Objectives</CardTitle>
              <CardDescription>What you&apos;ll learn in this lesson</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {lesson.objectives.map((objective: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300">{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Code Example */}
          {lesson.codeExample && (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Code Example</CardTitle>
                <CardDescription>Example implementation</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm text-slate-300 font-mono">{lesson.codeExample}</code>
                </pre>
              </CardContent>
            </Card>
          )}

          {/* Exercises */}
          {lesson.exercises && lesson.exercises.length > 0 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Hands-on Exercises</CardTitle>
                <CardDescription>Practice what you&apos;ve learned</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {lesson.exercises.map((exercise: string, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-slate-700/50">
                      <div className="h-6 w-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-slate-300">{exercise}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          {/* Lesson Actions */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Lesson Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" size="lg">
                <Play className="h-4 w-4 mr-2" />
                Start {getTypeLabel()}
              </Button>
              
              {lesson.type === 'video' && (
                <Button variant="outline" className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  View Transcript
                </Button>
              )}
              
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                Download Resources
              </Button>
            </CardContent>
          </Card>

          {/* Resources */}
          {lesson.resources && lesson.resources.length > 0 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Additional Resources</CardTitle>
                <CardDescription>Supplementary materials</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lesson.resources.map((resource: any, index: number) => (
                    <Link
                      key={index}
                      href={resource.url}
                      className="flex items-center gap-2 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors text-slate-300"
                    >
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">{resource.title}</span>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Progress */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Lesson Status</span>
                  <Badge variant="secondary">In Progress</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Time Spent</span>
                  <span className="text-sm">0 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Completion</span>
                  <span className="text-sm">0%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Navigation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full" disabled>
                ← Previous Lesson
              </Button>
              <Button asChild className="w-full">
                <Link href={`/learn/${pathSlug}/module/${moduleId}/lesson/${parseInt(lessonId.split('.')[1]) + 1}`}>
                  Next Lesson →
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
