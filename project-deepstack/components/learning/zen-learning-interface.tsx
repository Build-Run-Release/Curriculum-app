'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Target, 
  Clock, 
  CheckCircle,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTierAccess } from '@/components/hoc/with-tiered-access';
import { curriculum } from '@/lib/curriculum';

interface ZenLearningInterfaceProps {
  pathName: string;
  moduleId: string;
  children: React.ReactNode;
}

export function ZenLearningInterface({ pathName, moduleId, children }: ZenLearningInterfaceProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set());
  
  const { hasAccess, loading } = useTierAccess('PRO_ACCELERATOR');
  
  const path = curriculum.paths.find(p => p.name === pathName);
  
  useEffect(() => {
    // Handle keyboard shortcuts
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'b':
            e.preventDefault();
            setIsSidebarCollapsed(prev => !prev);
            break;
          case 'f':
            e.preventDefault();
            setIsFocusMode(prev => !prev);
            break;
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center p-8">
          <BookOpen className="h-16 w-16 text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Premium Content</h2>
          <p className="text-slate-400 mb-6 max-w-md">
            This learning path requires a Pro Accelerator subscription to access.
          </p>
          <Button onClick={() => window.location.href = '/pricing'}>
            Upgrade to Pro
          </Button>
        </div>
      </div>
    );
  }
  
  const toggleWeek = (weekId: number) => {
    setExpandedWeeks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(weekId)) {
        newSet.delete(weekId);
      } else {
        newSet.add(weekId);
      }
      return newSet;
    });
  };
  
  return (
    <div className={`flex h-screen bg-slate-950 ${isFocusMode ? 'overflow-hidden' : ''}`}>
      {/* Collapsible Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isSidebarCollapsed ? 60 : 320,
          transition: { duration: 0.3, ease: 'easeInOut' }
        }}
        className={`bg-slate-900 border-r border-slate-800 flex-shrink-0 ${
          isFocusMode ? 'hidden' : ''
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            {!isSidebarCollapsed && (
              <h3 className="text-white font-semibold truncate">
                {path?.title || 'Learning Path'}
              </h3>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="text-slate-400 hover:text-white"
            >
              {isSidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>
          
          {/* Hierarchical Tree View */}
          <div className="flex-1 overflow-y-auto p-4">
            {path?.weeks.map((week, weekIndex) => (
              <div key={week.id} className="mb-4">
                <motion.div
                  layout
                  className="space-y-2"
                >
                  <Button
                    variant="ghost"
                    onClick={() => toggleWeek(weekIndex)}
                    className={`w-full justify-between text-left ${
                      isSidebarCollapsed ? 'p-2' : 'p-3'
                    } ${
                      expandedWeeks.has(weekIndex) 
                        ? 'bg-slate-800 text-white' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      {!isSidebarCollapsed && (
                        <span className="truncate">
                          Week {weekIndex + 1}: {week.title}
                        </span>
                      )}
                    </div>
                    {!isSidebarCollapsed && (
                      <ChevronRight 
                        className={`h-4 w-4 transition-transform ${
                          expandedWeeks.has(weekIndex) ? 'rotate-90' : ''
                        }`} 
                      />
                    )}
                  </Button>
                  
                  {/* Week Days */}
                  <AnimatePresence>
                    {expandedWeeks.has(weekIndex) && !isSidebarCollapsed && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="ml-6 space-y-1"
                      >
                        {week.days.map((day, dayIndex) => (
                          <Button
                            key={day.id}
                            variant="ghost"
                            size="sm"
                            asChild
                            className={`w-full justify-start text-left p-2 ${
                              moduleId === `week-${weekIndex + 1}-day-${dayIndex + 1}`
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-500 hover:text-white hover:bg-slate-700'
                            }`}
                          >
                            <a href={`/learn/${pathName}/week-${weekIndex + 1}-day-${dayIndex + 1}`}>
                              <div className="flex items-center gap-2">
                                <BookOpen className="h-3 w-3" />
                                <span className="text-sm truncate">
                                  Day {dayIndex + 1}: {day.title}
                                </span>
                                {day.completed && (
                                  <CheckCircle className="h-3 w-3 text-green-400" />
                                )}
                              </div>
                            </a>
                          </Button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.aside>
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Focus Mode Controls */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isFocusMode ? 1 : 0 }}
          className={`bg-slate-800 p-4 border-b border-slate-700 flex items-center justify-between ${
            isFocusMode ? 'block' : 'hidden'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-slate-300">
              <Eye className="h-4 w-4" />
              <span className="text-sm">Focus Mode</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFocusMode(!isFocusMode)}
              className="text-slate-400 hover:text-white"
            >
              {isFocusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
          </div>
          <div className="text-slate-400 text-sm">
            Press Ctrl+F to toggle focus mode
          </div>
        </motion.div>
        
        {/* Content Area */}
        <div className={`flex-1 overflow-y-auto ${
          isFocusMode ? 'prose-invert max-w-4xl mx-auto p-8' : 'p-6'
        }`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={moduleId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
