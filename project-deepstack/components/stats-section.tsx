import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Code2, Trophy, Zap } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '10,000+',
    label: 'Active Learners',
    description: 'Growing community of developers'
  },
  {
    icon: Code2,
    value: '50+',
    label: 'Challenges',
    description: 'Real-world coding problems'
  },
  {
    icon: Trophy,
    value: '1,000+',
    label: 'Badges Earned',
    description: 'Achievements unlocked'
  },
  {
    icon: Zap,
    value: '100ms',
    label: 'Avg Response',
    description: 'Lightning-fast IDE'
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Developers Worldwide
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Join thousands of developers mastering enterprise-grade skills
          </p>
        </div>
        
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="font-semibold">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
