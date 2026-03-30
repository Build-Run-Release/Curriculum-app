'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { MonacoBinding } from 'y-monaco';
import * as monaco from 'monaco-editor';
import { useTheme } from 'next-themes';
import { User } from '@/lib/types';

interface RealTimeEditorProps {
  documentId: string;
  initialCode: string;
  language: string;
  theme?: string;
  user: User;
  onUserJoin?: (user: User) => void;
  onUserLeave?: (userId: string) => void;
}

export function RealTimeEditor({
  documentId,
  initialCode,
  language,
  user,
  onUserJoin,
  onUserLeave,
}: RealTimeEditorProps) {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor>();
  const providerRef = useRef<WebsocketProvider>();
  const yDocRef = useRef<Y.Doc>();
  const bindingRef = useRef<MonacoBinding>();
  const [connectedUsers, setConnectedUsers] = useState<Map<string, User>>(new Map());
  const [isConnected, setIsConnected] = useState(false);
  const { theme } = useTheme();

  // Initialize YJS document and WebSocket provider
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Create YJS document
    const yDoc = new Y.Doc();
    yDocRef.current = yDoc;

    // Get or create text document
    const yText = yDoc.getText('monaco');

    // Initialize with initial code if empty
    if (yText.length === 0) {
      yText.insert(0, initialCode);
    }

    // Create WebSocket provider
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:1234';
    const provider = new WebsocketProvider(wsUrl, documentId, yDoc, {
      connect: true,
    });

    providerRef.current = provider;

    // Handle connection events
    provider.on('status', (event: any) => {
      setIsConnected(event.status === 'connected');
    });

    // Handle user awareness
    const awareness = provider.awareness;

    // Set local user info
    awareness.setLocalStateField('user', {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      color: user.color || getRandomColor(),
    });

    // Handle remote user changes
    awareness.on('change', (changes: any) => {
      const users = new Map<string, User>();
      
      awareness.getStates().forEach((state: any, clientId: string) => {
        if (state.user) {
          users.set(clientId, state.user);
        }
      });

      const previousUsers = connectedUsers;
      setConnectedUsers(users);

      // Detect user joins/leaves
      users.forEach((remoteUser, clientId) => {
        if (!previousUsers.has(clientId)) {
          onUserJoin?.(remoteUser);
        }
      });

      previousUsers.forEach((prevUser, clientId) => {
        if (!users.has(clientId)) {
          onUserLeave?.(clientId);
        }
      });
    });

    return () => {
      provider.destroy();
      yDoc.destroy();
    };
  }, [documentId, initialCode, user, onUserJoin, onUserLeave]);

  // Initialize Monaco Editor with YJS binding
  useEffect(() => {
    if (typeof window === 'undefined' || !yDocRef.current) return;

    const editor = monaco.editor.create(document.getElementById('collaborative-editor')!, {
      theme: theme === 'dark' ? 'vs-dark' : 'vs-light',
      language,
      automaticLayout: true,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      fontSize: 14,
      lineNumbers: 'on',
      renderWhitespace: 'selection',
      wordWrap: 'on',
    });

    editorRef.current = editor;

    // Create YJS binding for Monaco
    const yText = yDocRef.current.getText('monaco');
    const binding = new MonacoBinding(
      yText,
      editor.getModel()!,
      new Set([editor]),
      awareness?.getLocalState()?.user
    );

    bindingRef.current = binding;

    // Setup cursor tracking
    setupCursorTracking(editor, providerRef.current!.awareness);

    return () => {
      binding.destroy();
      editor.dispose();
    };
  }, [theme, language]);

  const setupCursorTracking = (
    editor: monaco.editor.IStandaloneCodeEditor,
    awareness: any
  ) => {
    // Track cursor position
    let lastPosition = editor.getPosition();

    const updateCursor = () => {
      const position = editor.getPosition();
      if (position && position !== lastPosition) {
        lastPosition = position;
        
        awareness.setLocalStateField('cursor', {
          line: position.lineNumber,
          column: position.column,
        });
      }
    };

    editor.onDidChangeCursorPosition(updateCursor);

    // Track selection
    const updateSelection = () => {
      const selection = editor.getSelection();
      if (selection && !selection.isEmpty()) {
        awareness.setLocalStateField('selection', {
          start: { line: selection.startLineNumber, column: selection.startColumn },
          end: { line: selection.endLineNumber, column: selection.endColumn },
        });
      } else {
        awareness.setLocalStateField('selection', null);
      }
    };

    editor.onDidChangeCursorSelection(updateSelection);
  };

  const getRandomColor = () => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
      '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const renderRemoteCursors = useCallback(() => {
    if (!editorRef.current) return;

    const editor = editorRef.current;
    const decorations: string[] = [];

    connectedUsers.forEach((remoteUser, clientId) => {
      if (clientId === user.id) return; // Skip local user

      const state = providerRef.current?.awareness.getState(clientId);
      if (!state) return;

      // Render cursor
      if (state.cursor) {
        const cursorDecoration = {
          range: new monaco.Range(
            state.cursor.line,
            state.cursor.column,
            state.cursor.line,
            state.cursor.column
          ),
          options: {
            className: `collaboration-cursor`,
            hoverMessage: { value: remoteUser.name },
            afterContentClassName: `collaboration-cursor-after`,
            stickiness: monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          },
        };

        decorations.push(cursorDecoration);
      }

      // Render selection
      if (state.selection) {
        const selectionDecoration = {
          range: new monaco.Range(
            state.selection.start.line,
            state.selection.start.column,
            state.selection.end.line,
            state.selection.end.column
          ),
          options: {
            className: 'collaboration-selection',
            hoverMessage: { value: `${remoteUser.name}'s selection` },
            stickiness: monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          },
        };

        decorations.push(selectionDecoration);
      }
    });

    // Apply decorations
    const decorationIds = editor.deltaDecorations([], decorations);

    return () => {
      editor.deltaDecorations(decorationIds, []);
    };
  }, [connectedUsers, user.id]);

  // Update decorations when users change
  useEffect(() => {
    const cleanup = renderRemoteCursors();
    return cleanup;
  }, [renderRemoteCursors]);

  return (
    <div className="flex flex-col h-full">
      {/* Collaboration Header */}
      <div className="flex items-center justify-between p-2 border-b bg-muted">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-sm">
            {isConnected ? 'Connected' : 'Connecting...'}
          </span>
          <span className="text-sm text-muted-foreground">
            {connectedUsers.size} user{connectedUsers.size !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Connected Users */}
        <div className="flex items-center gap-1">
          {Array.from(connectedUsers.values()).map((remoteUser) => (
            <div
              key={remoteUser.id}
              className="flex items-center gap-1 px-2 py-1 rounded-full bg-background border"
              title={remoteUser.name}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: remoteUser.color }}
              />
              <span className="text-xs truncate max-w-20">
                {remoteUser.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1">
        <div id="collaborative-editor" className="w-full h-full" />
      </div>

      {/* CSS for collaboration cursors */}
      <style jsx>{`
        .collaboration-cursor {
          width: 2px;
          pointer-events: none;
          z-index: 1000;
        }
        
        .collaboration-cursor::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 8px;
          height: 16px;
          background: inherit;
          clip-path: polygon(0 0, 100% 50%, 0 100%);
        }
        
        .collaboration-selection {
          background-color: rgba(59, 130, 246, 0.2);
          border: 1px solid rgba(59, 130, 246, 0.4);
        }
      `}</style>
    </div>
  );
}
