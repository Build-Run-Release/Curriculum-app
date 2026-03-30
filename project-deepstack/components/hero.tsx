import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code2, Shield, Zap } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative py-20 lg:py-32">
      <div className="container">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Master{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Enterprise-Grade
              </span>{' '}
              Development
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Solve complex full-stack challenges in a browser-based IDE with real-time collaboration 
              and performance tracking. Go beyond tutorials and build production-ready applications.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base">
              <Link href="/learn">
                Start Learning
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <Link href="/challenge">Try a Challenge</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
            <div className="flex flex-col items-center space-y-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                <Code2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold">Browser IDE</h3>
              <p className="text-sm text-muted-foreground text-center">
                Monaco Editor with real-time collaboration
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold">Security First</h3>
              <p className="text-sm text-muted-foreground text-center">
                Learn secure coding practices
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900">
                <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold">Performance</h3>
              <p className="text-sm text-muted-foreground text-center">
                Optimize for production environments
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
