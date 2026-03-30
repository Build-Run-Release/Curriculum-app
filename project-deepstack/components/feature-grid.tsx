import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lock, Database, Users, Rocket, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Security & Identity',
    description: 'Master authentication, JWT rotation, and security best practices',
    difficulty: 'Advanced',
    color: 'text-red-600',
    bgColor: 'bg-red-100 dark:bg-red-900',
  },
  {
    icon: Database,
    title: 'Database Optimization',
    description: 'Sub-100ms queries with composite indexes and full-text search',
    difficulty: 'Intermediate',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100 dark:bg-blue-900',
  },
  {
    icon: Users,
    title: 'Concurrency & Infrastructure',
    description: 'Build scalable systems with message queues and crash recovery',
    difficulty: 'Advanced',
    color: 'text-green-600',
    bgColor: 'bg-green-100 dark:bg-green-900',
  },
  {
    icon: Rocket,
    title: 'Frontend Performance',
    description: 'Achieve 100/100 Lighthouse score with code splitting',
    difficulty: 'Intermediate',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100 dark:bg-purple-900',
  },
  {
    icon: Lock,
    title: 'Security Linter',
    description: 'Real-time detection of security anti-patterns',
    difficulty: 'Expert',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100 dark:bg-orange-900',
  },
  {
    icon: Zap,
    title: 'Performance Budget',
    description: 'Track bundle size and execution time in real-time',
    difficulty: 'Intermediate',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900',
  },
];

export function FeatureGrid() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Deep Learning Modules
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Go beyond basic tutorials and master enterprise-grade concepts through hands-on challenges
          </p>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader>
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${feature.bgColor}`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <Badge variant="secondary" className="w-fit">
                  {feature.difficulty}
                </Badge>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
