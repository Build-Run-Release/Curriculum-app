import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Challenge } from '@/lib/types';
import { Shield, AlertTriangle, Info, CheckCircle } from 'lucide-react';

interface SecurityLinterProps {
  challenge: Challenge;
}

export function SecurityLinter({ challenge }: SecurityLinterProps) {
  // Mock security issues
  const securityIssues = [
    {
      type: 'danger',
      title: 'Potential XSS Vulnerability',
      description: 'Using dangerouslySetInnerHTML can lead to XSS attacks',
      line: 15,
      suggestion: 'Use safe alternatives like DOM manipulation or text content'
    },
    {
      type: 'warning',
      title: 'Hardcoded Secret Detected',
      description: 'API keys or secrets should not be hardcoded',
      line: 23,
      suggestion: 'Use environment variables or secure storage'
    },
    {
      type: 'info',
      title: 'Missing Input Validation',
      description: 'User input should always be validated and sanitized',
      line: 31,
      suggestion: 'Add validation using zod or similar library'
    }
  ];

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'danger':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'info':
        return <Info className="h-4 w-4 text-blue-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const getIssueBadge = (type: string) => {
    switch (type) {
      case 'danger':
        return <Badge variant="destructive">Critical</Badge>;
      case 'warning':
        return <Badge variant="secondary">Warning</Badge>;
      case 'info':
        return <Badge variant="outline">Info</Badge>;
      default:
        return <Badge variant="default">Safe</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Security Score</span>
            <Badge variant="destructive">65/100</Badge>
          </div>
          
          <div className="space-y-3">
            {securityIssues.map((issue, index) => (
              <div key={index} className="border rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {getIssueIcon(issue.type)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{issue.title}</h4>
                      {getIssueBadge(issue.type)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {issue.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Line {issue.line}</span>
                      <span>•</span>
                      <span>{issue.suggestion}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Security Best Practices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Always validate and sanitize user input</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Use environment variables for secrets</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Avoid eval() and Function() constructor</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Implement proper authentication and authorization</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Use HTTPS and secure headers</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Learning Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <a href="#" className="block p-2 rounded hover:bg-muted transition-colors">
              <div className="font-medium">OWASP Top 10</div>
              <div className="text-xs text-muted-foreground">
                Most critical web application security risks
              </div>
            </a>
            <a href="#" className="block p-2 rounded hover:bg-muted transition-colors">
              <div className="font-medium">Security Cheat Sheet</div>
              <div className="text-xs text-muted-foreground">
                Quick reference for secure coding practices
              </div>
            </a>
            <a href="#" className="block p-2 rounded hover:bg-muted transition-colors">
              <div className="font-medium">XSS Prevention</div>
              <div className="text-xs text-muted-foreground">
                How to prevent cross-site scripting attacks
              </div>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
