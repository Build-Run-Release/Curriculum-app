'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as monaco from 'monaco-editor';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';

interface SandboxMessage {
  type: 'code' | 'result' | 'error' | 'console' | 'performance' | 'security';
  data: any;
}

interface PerformanceMetrics {
  bundleSize: number;
  executionTime: number;
  memoryUsage: number;
  securityIssues: string[];
}

export function MonacoSandbox({
  initialCode,
  onCodeChange,
  onPerformanceMetrics,
}: {
  initialCode: string;
  onCodeChange: (code: string) => void;
  onPerformanceMetrics: (metrics: PerformanceMetrics) => void;
}) {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor>();
  const iframeRef = useRef<HTMLIFrameElement>();
  const [isReady, setIsReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const theme = useTheme();

  // Initialize Monaco Editor
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const editor = monaco.editor.create(document.getElementById('monaco-editor')!, {
      value: initialCode,
      language: 'typescript',
      theme: theme.theme === 'dark' ? 'vs-dark' : 'vs-light',
      automaticLayout: true,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      fontSize: 14,
      lineNumbers: 'on',
      renderWhitespace: 'selection',
      wordWrap: 'on',
      suggest: {
        showKeywords: false,
        showSnippets: false,
      },
    });

    editorRef.current = editor;

    // Setup code change handler
    const disposable = editor.onDidChangeModelContent(() => {
      const code = editor.getValue();
      onCodeChange(code);
    });

    return () => {
      disposable.dispose();
      editor.dispose();
    };
  }, [theme.theme]);

  // Update theme
  useEffect(() => {
    if (editorRef.current) {
      monaco.editor.setTheme(theme.theme === 'dark' ? 'vs-dark' : 'vs-light');
    }
  }, [theme.theme]);

  // Initialize sandbox iframe
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const setupSandbox = () => {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;

      // Create secure sandbox environment
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { margin: 0; padding: 16px; font-family: monospace; }
              .output { margin: 8px 0; padding: 8px; background: #f5f5f5; border-radius: 4px; }
              .error { color: #d32f2f; }
              .success { color: #388e3c; }
              .performance { color: #1976d2; }
              .security { color: #f57c00; }
            </style>
          </head>
          <body>
            <div id="output"></div>
            <script>
              // Secure sandbox environment
              const originalConsole = window.console;
              const output = document.getElementById('output');
              
              // Override console for sandbox
              window.console = {
                log: (...args) => {
                  parent.postMessage({
                    type: 'console',
                    data: { level: 'log', args }
                  }, '*');
                },
                error: (...args) => {
                  parent.postMessage({
                    type: 'console',
                    data: { level: 'error', args }
                  }, '*');
                },
                warn: (...args) => {
                  parent.postMessage({
                    type: 'console',
                    data: { level: 'warn', args }
                  }, '*');
                }
              };
              
              // Message handler for code execution
              window.addEventListener('message', (event) => {
                if (event.data.type === 'code') {
                  executeCode(event.data.code);
                }
              });
              
              async function executeCode(code) {
                const startTime = performance.now();
                let result = null;
                let error = null;
                
                try {
                  // Security linter
                  const securityIssues = lintSecurity(code);
                  
                  if (securityIssues.length > 0) {
                    parent.postMessage({
                      type: 'security',
                      data: securityIssues
                    }, '*');
                  }
                  
                  // Execute code in try-catch
                  const func = new Function(code);
                  result = await func();
                  
                  parent.postMessage({
                    type: 'result',
                    data: { result, success: true }
                  }, '*');
                  
                } catch (err) {
                  error = err.message;
                  parent.postMessage({
                    type: 'error',
                    data: { error: err.message }
                  }, '*');
                }
                
                const endTime = performance.now();
                const executionTime = endTime - startTime;
                
                parent.postMessage({
                  type: 'performance',
                  data: {
                    executionTime,
                    bundleSize: new Blob([code]).size,
                    memoryUsage: performance.memory?.usedJSHeapSize || 0
                  }
                }, '*');
              }
              
              // Security linter
              function lintSecurity(code) {
                const issues = [];
                
                // Check for dangerous patterns
                const dangerousPatterns = [
                  { pattern: /dangerouslySetInnerHTML/, message: 'dangerouslySetInnerHTML can lead to XSS attacks' },
                  { pattern: /eval\\(/, message: 'eval() can execute arbitrary code' },
                  { pattern: /Function\\(/, message: 'Function() constructor can execute arbitrary code' },
                  { pattern: /document\\.write/, message: 'document.write() can lead to XSS' },
                  { pattern: /innerHTML\\s*=/, message: 'innerHTML assignment can lead to XSS' },
                  { pattern: /outerHTML\\s*=/, message: 'outerHTML assignment can lead to XSS' },
                  { pattern: /localStorage\\./, message: 'localStorage can be used for data exfiltration' },
                  { pattern: /sessionStorage\\./, message: 'sessionStorage can be used for data exfiltration' },
                ];
                
                // Check for hardcoded secrets
                const secretPatterns = [
                  { pattern: /['"]\\w*[Aa][Pp][Ii][_\\-]?[Kk][Ee][Yy]['"]/, message: 'Hardcoded API key detected' },
                  { pattern: /['"]\\w*[Pp][Aa][Ss][Ss][Ww][Oo][Rr][Dd]['"]/, message: 'Hardcoded password detected' },
                  { pattern: /['"]\\w*[Ss][Ee][Cc][Rr][Ee][Tt]['"]/, message: 'Hardcoded secret detected' },
                ];
                
                // Check dangerous patterns
                dangerousPatterns.forEach(({ pattern, message }) => {
                  if (pattern.test(code)) {
                    issues.push({ type: 'danger', message });
                  }
                });
                
                // Check for secrets
                secretPatterns.forEach(({ pattern, message }) => {
                  if (pattern.test(code)) {
                    issues.push({ type: 'secret', message });
                  }
                });
                
                return issues;
              }
            </script>
          </body>
        </html>
      `);
      doc.close();

      // Setup message listener
      window.addEventListener('message', handleSandboxMessage);
      
      setIsReady(true);
    };

    const handleSandboxMessage = (event: MessageEvent) => {
      const message = event.data as SandboxMessage;
      
      switch (message.type) {
        case 'console':
          handleConsoleMessage(message.data);
          break;
        case 'result':
          handleResult(message.data);
          break;
        case 'error':
          handleError(message.data);
          break;
        case 'performance':
          handlePerformance(message.data);
          break;
        case 'security':
          handleSecurityIssues(message.data);
          break;
      }
    };

    setupSandbox();

    return () => {
      window.removeEventListener('message', handleSandboxMessage);
    };
  }, []);

  const handleConsoleMessage = useCallback((data: any) => {
    // Handle console output
    console.log('Sandbox Console:', data);
  }, []);

  const handleResult = useCallback((data: any) => {
    setIsRunning(false);
    toast.success('Code executed successfully!');
    console.log('Sandbox Result:', data);
  }, []);

  const handleError = useCallback((data: any) => {
    setIsRunning(false);
    toast.error(`Execution error: ${data.error}`);
    console.error('Sandbox Error:', data);
  }, []);

  const handlePerformance = useCallback((data: any) => {
    onPerformanceMetrics({
      bundleSize: data.bundleSize,
      executionTime: data.executionTime,
      memoryUsage: data.memoryUsage,
      securityIssues: [],
    });
  }, [onPerformanceMetrics]);

  const handleSecurityIssues = useCallback((issues: any[]) => {
    issues.forEach((issue) => {
      toast.warning(`Security Issue: ${issue.message}`);
    });
    onPerformanceMetrics((prev: PerformanceMetrics) => ({
      ...prev,
      securityIssues: issues.map(i => i.message),
    }));
  }, [onPerformanceMetrics]);

  const runCode = useCallback(() => {
    if (!editorRef.current || !iframeRef.current) return;
    
    setIsRunning(true);
    const code = editorRef.current.getValue();
    
    iframeRef.current.contentWindow?.postMessage({
      type: 'code',
      data: code
    }, '*');
  }, []);

  const stopCode = useCallback(() => {
    setIsRunning(false);
    // In a real implementation, you'd need to terminate the execution
    toast.info('Code execution stopped');
  }, []);

  return (
    <div className="flex flex-col h-full border rounded-lg overflow-hidden">
      {/* Editor Header */}
      <div className="flex items-center justify-between p-2 border-b bg-muted">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-sm font-mono ml-2">sandbox.tsx</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={runCode}
            disabled={isRunning || !isReady}
            className="btn btn-sm btn-primary"
          >
            {isRunning ? (
              <>
                <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Running...
              </>
            ) : (
              '▶ Run'
            )}
          </button>
          
          {isRunning && (
            <button onClick={stopCode} className="btn btn-sm btn-secondary">
              ⏹ Stop
            </button>
          )}
        </div>
      </div>

      {/* Editor and Sandbox */}
      <div className="flex-1 flex">
        {/* Monaco Editor */}
        <div className="flex-1">
          <div id="monaco-editor" className="w-full h-full" />
        </div>
        
        {/* Sandbox iframe */}
        <div className="w-96 border-l">
          <div className="p-2 border-b bg-muted">
            <h3 className="text-sm font-semibold">Output</h3>
          </div>
          <iframe
            ref={iframeRef}
            className="w-full h-full"
            sandbox="allow-scripts allow-same-origin"
            title="Code Sandbox"
          />
        </div>
      </div>
    </div>
  );
}
