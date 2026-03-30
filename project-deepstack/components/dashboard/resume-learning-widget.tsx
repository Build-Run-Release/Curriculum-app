import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Clock, CheckCircle, BookOpen } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ResumeLearningWidgetProps {
  userId: string;
}

async function getNextLesson(userId: string) {
  // Get the most recently accessed incomplete module
  const recentProgress = await prisma.userProgress.findMany({
    where: {
      userId,
      status: {
        in: ['IN_PROGRESS', 'PAUSED']
      }
    },
    orderBy: {
      lastAccessedAt: 'desc'
    },
    include: {
      path: true
    }
  });
  
  if (recentProgress.length > 0) {
    return recentProgress[0];
  }
  
  // If no in-progress modules, get the first not started module
  const firstModule = await prisma.userProgress.findFirst({
    where: {
      userId,
      status: 'NOT_STARTED'
    },
    orderBy: {
      path: {
        order: 'asc'
      }
    },
    include: {
      path: true
    }
  });
  
  return firstModule;
}

export async function ResumeLearningWidget({ userId }: ResumeLearningWidgetProps) {
  const nextLesson = await getNextLesson(userId);
  
  if (!nextLesson) {
    return (
      <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            All Caught Up!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-slate-600 mb-4">
            You've completed all available modules. Great work!
          </p>
          <Button variant="outline">
            Explore New Paths
          </Button>
        </CardContent>
      </Card>
    );
  }
  
  const timeSinceLastAccess = formatDistanceToNow(
    new Date(nextLesson.lastAccessedAt),
    { addSuffix: true }
  );
  
  const progressPercentage = nextLesson.status === 'COMPLETED' ? 100 : 
    nextLesson.status === 'IN_PROGRESS' ? 45 : 0;
  
  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Resume Learning
          </CardTitle>
          <span className="text-sm text-slate-500">
            {timeSinceLastAccess}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-slate-900 mb-1">
            {nextLesson.path.title}
          </h4>
          <p className="text-slate-600 text-sm">
            Module {nextLesson.moduleId || 'Introduction'}
          </p>
        </div>
        
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Progress</span>
            <span className="font-medium">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
        
        {/* Time Tracking */}
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{nextLesson.timeSpent || 0}min spent</span>
          </div>
          {nextLesson.attempts && (
            <div className="flex items-center gap-1">
              <span>{nextLesson.attempts} attempts</span>
            </div>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button className="flex-1" asChild>
            <a href={`/learn/${nextLesson.path.name}/${nextLesson.moduleId || 'intro'}`}>
              <Play className="h-4 w-4 mr-2" />
              {nextLesson.status === 'NOT_STARTED' ? 'Start' : 'Resume'}
            </a>
          </Button>
          
          {nextLesson.notes && (
            <Button variant="outline" size="sm">
              View Notes
            </Button>
          )}
        </div>
        
        {/* Bookmark Position */}
        {nextLesson.bookmarkPosition && (
          <div className="text-xs text-slate-500 bg-slate-100 rounded p-2">
            <span className="font-medium">Bookmarked:</span> {nextLesson.bookmarkPosition}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
