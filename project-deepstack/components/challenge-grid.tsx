import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Challenge, Path } from '@/lib/types';

interface ChallengeGridProps {
  challenges: Challenge[];
  path: Path;
}

export function ChallengeGrid({ challenges, path }: ChallengeGridProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Challenges</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challenges.map((challenge) => (
          <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{challenge.title}</CardTitle>
                <Badge variant={challenge.difficulty === 'advanced' ? 'destructive' : 'default'}>
                  {challenge.difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                {challenge.description}
              </CardDescription>
              <div className="flex flex-wrap gap-1 mb-4">
                {(() => {
                  const tags = typeof challenge.tags === 'string' 
                    ? JSON.parse(challenge.tags) 
                    : challenge.tags;
                  return tags?.map((tag: string) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ));
                })()}
              </div>
              <Link href={`/challenge/${challenge.id}`}>
                <Button className="w-full">
                  Start Challenge
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
