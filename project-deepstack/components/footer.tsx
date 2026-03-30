import Link from 'next/link';
import { Github, Twitter, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">DeepStack</h3>
            <p className="text-sm text-muted-foreground">
              Master enterprise-grade development through hands-on challenges.
            </p>
            <div className="flex space-x-4">
              <Link href="https://github.com" className="text-muted-foreground hover:text-foreground">
                <Github className="h-4 w-4" />
              </Link>
              <Link href="https://twitter.com" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-4 w-4" />
              </Link>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Learn</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/learn/security" className="hover:text-foreground">Security</Link></li>
              <li><Link href="/learn/optimization" className="hover:text-foreground">Database</Link></li>
              <li><Link href="/learn/concurrency" className="hover:text-foreground">Concurrency</Link></li>
              <li><Link href="/learn/performance" className="hover:text-foreground">Performance</Link></li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Community</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/donate" className="hover:text-foreground">Donate</Link></li>
              <li><Link href="/scholarships" className="hover:text-foreground">Scholarships</Link></li>
              <li><Link href="/transparency" className="hover:text-foreground">Transparency</Link></li>
              <li><Link href="/contributors" className="hover:text-foreground">Contributors</Link></li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/docs" className="hover:text-foreground">Documentation</Link></li>
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link href="/support" className="hover:text-foreground">Support</Link></li>
              <li><Link href="/status" className="hover:text-foreground">Status</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            Built with <Heart className="inline h-3 w-3 text-red-500" /> by the DeepStack team
          </p>
          <p className="mt-2">
            © 2024 DeepStack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
