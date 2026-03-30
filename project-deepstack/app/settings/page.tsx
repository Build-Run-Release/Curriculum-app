import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Bell, Shield, Palette, Globe, CreditCard, HelpCircle, LogOut } from 'lucide-react';

export default function SettingsPage() {
  // Mock user data
  const user = {
    name: 'Demo User',
    email: 'demo@deepstack.app',
    tier: 'FREE',
    notifications: {
      email: true,
      push: false,
      updates: true,
      marketing: false,
    },
    preferences: {
      theme: 'dark',
      language: 'en',
      timezone: 'UTC',
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-slate-400">Manage your account settings and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-lg">Settings Menu</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <nav className="space-y-1">
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <User className="h-4 w-4 mr-2" />
                    Profile Settings
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <Bell className="h-4 w-4 mr-2" />
                    Notifications
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <Shield className="h-4 w-4 mr-2" />
                    Security
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <Palette className="h-4 w-4 mr-2" />
                    Appearance
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Billing & Plans
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <Globe className="h-4 w-4 mr-2" />
                    Language & Region
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-left hover:bg-slate-700">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Help & Support
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Info */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Update your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-300">Name</label>
                    <input 
                      type="text" 
                      value={user.name}
                      className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-300">Email</label>
                    <input 
                      type="email" 
                      value={user.email}
                      className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white"
                      readOnly
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Current Plan</p>
                    <p className="text-xs text-slate-400">Manage your subscription and billing</p>
                  </div>
                  <Badge variant="outline">{user.tier}</Badge>
                </div>
                <div className="pt-4 space-y-2">
                  <Button variant="outline" className="w-full">Change Email</Button>
                  <Button variant="outline" className="w-full">Change Password</Button>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Control how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Email Notifications</p>
                    <p className="text-xs text-slate-400">Receive updates via email</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={user.notifications.email}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded"
                    readOnly
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Push Notifications</p>
                    <p className="text-xs text-slate-400">Receive browser push notifications</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={user.notifications.push}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded"
                    readOnly
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Learning Updates</p>
                    <p className="text-xs text-slate-400">Get notified about new content</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={user.notifications.updates}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded"
                    readOnly
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Marketing Emails</p>
                    <p className="text-xs text-slate-400">Receive promotional content</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={user.notifications.marketing}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded"
                    readOnly
                  />
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
                <CardDescription>Customize your experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-300">Theme</label>
                  <select className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white">
                    <option value="dark" selected>Dark</option>
                    <option value="light">Light</option>
                    <option value="system">System</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300">Language</label>
                  <select className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white">
                    <option value="en" selected>English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300">Timezone</label>
                  <select className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white">
                    <option value="UTC" selected>UTC</option>
                    <option value="EST">EST</option>
                    <option value="PST">PST</option>
                    <option value="GMT">GMT</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="bg-slate-800 border-slate-700 border-red-900/50">
              <CardHeader>
                <CardTitle className="text-red-400">Danger Zone</CardTitle>
                <CardDescription>Irreversible account actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Delete Account</p>
                    <p className="text-xs text-slate-400">Permanently delete your account and all data</p>
                  </div>
                  <Button variant="destructive" size="sm">Delete Account</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Sign Out</p>
                    <p className="text-xs text-slate-400">Sign out from all devices</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <LogOut className="h-4 w-4 mr-1" />
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
