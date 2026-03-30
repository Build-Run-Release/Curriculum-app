import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, Mail, Calendar, Trophy, Target, BookOpen, Settings } from 'lucide-react';

export default function ProfilePage() {
  // Mock user data
  const user = {
    name: 'Demo User',
    email: 'demo@deepstack.app',
    joinedDate: 'January 2024',
    tier: 'FREE',
    completedModules: 3,
    totalHours: 45,
    currentStreak: 7,
    badges: ['Fast Learner', 'Security Basics', 'Database Explorer'],
    enrolledPaths: [
      { name: 'Security & Identity', progress: 60, modules: 5, completed: 3 },
      { name: 'Database Design', progress: 30, modules: 5, completed: 1 },
    ]
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Profile</h1>
          <p className="text-slate-400">Manage your learning journey and track your progress</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{user.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {user.email}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Member Since</span>
                  <span className="text-sm">{user.joinedDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Current Tier</span>
                  <Badge variant="outline">{user.tier}</Badge>
                </div>
                <Button className="w-full" variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Account Settings
                </Button>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-lg">Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">Modules Completed</span>
                  </div>
                  <span className="text-lg font-bold">{user.completedModules}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Learning Hours</span>
                  </div>
                  <span className="text-lg font-bold">{user.totalHours}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm">Current Streak</span>
                  </div>
                  <span className="text-lg font-bold">{user.currentStreak} days</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Learning Progress */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>Track your progress through different learning paths</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {user.enrolledPaths.map((path, index) => (
                    <div key={index} className="p-4 rounded-lg bg-slate-700/50">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{path.name}</h3>
                        <span className="text-sm text-slate-400">{path.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-600 rounded-full h-2 mb-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${path.progress}%` }}
                        />
                      </div>
                      <p className="text-sm text-slate-400">
                        {path.completed} of {path.modules} modules completed
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Badges and milestones you've earned</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {user.badges.map((badge, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      <Trophy className="h-3 w-3 mr-1" />
                      {badge}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
