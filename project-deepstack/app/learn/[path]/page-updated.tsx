import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Shield, Database, Zap, Target, Clock, BookOpen, CheckCircle, Play, FileText, Code, Video, Terminal } from 'lucide-react';

// Deep dive module content with detailed lessons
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
      {
        id: 1,
        title: 'Authentication Fundamentals',
        duration: '10 hours',
        topics: ['Password Hashing', 'Session Management', 'Token-Based Auth'],
        lessons: [
          {
            id: '1.1',
            title: 'Password Security & Hashing',
            type: 'video',
            duration: '45 min',
            description: 'Understanding password vulnerabilities, bcrypt, scrypt, and Argon2',
            content: {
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
              ]
            }
          },
          {
            id: '1.2',
            title: 'Session Management Deep Dive',
            type: 'interactive',
            duration: '60 min',
            description: 'Cookie-based sessions, session fixation, and secure session handling',
            content: {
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
              ]
            }
          }
        ]
      },
      {
        id: 2,
        title: 'JWT Implementation',
        duration: '12 hours',
        topics: ['Token Structure', 'Signing & Verification', 'Refresh Tokens'],
        lessons: [
          {
            id: '2.1',
            title: 'JWT Structure & Claims',
            type: 'video',
            duration: '50 min',
            description: 'Deep dive into JWT header, payload, and signature structure',
            content: {
              objectives: [
                'Understand JWT three-part structure',
                'Learn standard claims (iss, sub, aud, exp, nbf, iat, jti)',
                'Custom claims and best practices',
                'JWT security considerations'
              ],
              codeExample: `// JWT payload example
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "1234567890",
    "name": "John Doe",
    "iat": 1516239022,
    "exp": 1516242622,
    "roles": ["user", "admin"],
    "permissions": ["read:posts", "write:posts"]
  }
}`,
              exercises: [
                'Decode and validate JWT tokens',
                'Implement custom claims',
                'Analyze JWT security vulnerabilities',
                'Create JWT debugging tools'
              ]
            }
          }
        ]
      }
    ]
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
      {
        id: 1,
        title: 'Relational Database Design',
        duration: '8 hours',
        topics: ['Normalization', 'Relationships', 'Constraints', 'ER Diagrams'],
        lessons: [
          {
            id: 'db.1.1',
            title: 'Database Normalization',
            type: 'video',
            duration: '60 min',
            description: '1NF, 2NF, 3NF, BCNF and when to denormalize',
            content: {
              objectives: [
                'Understand normalization forms (1NF, 2NF, 3NF, BCNF)',
                'Identify and eliminate data anomalies',
                'Design normalized database schemas',
                'Know when to denormalize for performance'
              ],
              codeExample: `-- Normalized database schema
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
              exercises: [
                'Normalize a denormalized database',
                'Create ER diagrams for complex systems',
                'Implement referential integrity constraints',
                'Analyze query performance impact of normalization'
              ]
            }
          }
        ]
      }
    ]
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
      {
        id: 1,
        title: 'Async Programming',
        duration: '10 hours',
        topics: ['Promises', 'Async/Await', 'Event Loop', 'Error Handling'],
        lessons: [
          {
            id: 'async.1.1',
            title: 'Mastering the Event Loop',
            type: 'video',
            duration: '55 min',
            description: 'Understanding JavaScript event loop, microtasks, and macrotasks',
            content: {
              objectives: [
                'Understand JavaScript event loop mechanism',
                'Differentiate between microtasks and macrotasks',
                'Implement efficient async patterns',
                'Avoid common async pitfalls'
              ],
              codeExample: `// Event loop demonstration
console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');

// Output: 1, 4, 3, 2
// Explanation: Microtasks (Promise) execute before macrotasks (setTimeout)`,
              exercises: [
                'Predict event loop execution order',
                'Implement custom async utilities',
                'Debug async race conditions',
                'Optimize async performance'
              ]
            }
          }
        ]
      }
    ]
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
      {
        id: 1,
        title: 'Frontend Optimization',
        duration: '12 hours',
        topics: ['Code Splitting', 'Lazy Loading', 'Bundle Analysis', 'Tree Shaking'],
        lessons: [
          {
            id: 'perf.1.1',
            title: 'Advanced Code Splitting',
            type: 'interactive',
            duration: '70 min',
            description: 'Dynamic imports, route-based splitting, and component-level splitting',
            content: {
              objectives: [
                'Implement dynamic imports for optimal loading',
                'Set up route-based code splitting',
                'Create component-level lazy loading',
                'Analyze bundle size impact'
              ],
              codeExample: `// Dynamic import with React.lazy
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}

// Route-based splitting with Next.js
const HomePage = dynamic(() => import('./HomePage'));
const AboutPage = dynamic(() => import('./AboutPage'));`,
              exercises: [
                'Implement dynamic imports in React',
                'Create route-based splitting strategy',
                'Optimize bundle size with tree shaking',
                'Measure loading performance improvements'
              ]
            }
          }
        ]
      }
    ]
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

      <div className="space-y-8">
        {path.modulesList.map((module: any) => (
          <Card key={module.id} className="bg-slate-800 border-slate-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                      {module.id}
                    </div>
                    {module.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {module.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {module.lessons?.length || 0} lessons
                    </span>
                  </CardDescription>
                </div>
                <Button asChild size="sm">
                  <Link href={`/learn/${pathSlug}/module/${module.id}`}>
                    <Play className="h-4 w-4 mr-2" />
                    Start Module
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {module.topics.map((topic: string, i: number) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              {module.lessons && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-white mb-3">Lessons</h4>
                  {module.lessons.map((lesson: any) => (
                    <div key={lesson.id} className="p-4 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {lesson.type === 'video' && <Video className="h-4 w-4 text-red-400" />}
                            {lesson.type === 'interactive' && <Terminal className="h-4 w-4 text-green-400" />}
                            {lesson.type === 'lab' && <Code className="h-4 w-4 text-blue-400" />}
                            <h5 className="font-medium text-white">{lesson.title}</h5>
                          </div>
                          <p className="text-sm text-slate-400 mb-2">{lesson.description}</p>
                          <div className="flex items-center gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {lesson.content?.objectives?.length || 0} objectives
                            </span>
                          </div>
                        </div>
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/learn/${pathSlug}/module/${module.id}/lesson/${lesson.id}`}>
                            Start
                          </Link>
                        </Button>
                      </div>

                      {lesson.content && (
                        <div className="mt-3 pt-3 border-t border-slate-600">
                          <h6 className="text-sm font-medium text-white mb-2">Learning Objectives:</h6>
                          <ul className="text-sm text-slate-400 space-y-1">
                            {lesson.content.objectives?.slice(0, 3).map((objective: string, i: number) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                                {objective}
                              </li>
                            ))}
                            {(lesson.content.objectives?.length || 0) > 3 && (
                              <li className="text-xs text-slate-500">
                                ...and {(lesson.content.objectives?.length || 0) - 3} more
                              </li>
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
