'use client'

import { useState, useEffect } from 'react'

interface ActivityEvent {
  id: string
  timestamp: Date
  agentId: string
  agentName: string
  emoji: string
  type: 'task_completed' | 'task_started' | 'error' | 'milestone' | 'communication' | 'heartbeat'
  title: string
  description?: string
  status?: 'success' | 'warning' | 'error' | 'info'
  duration?: number // milliseconds
  cost?: number
}

// Mock activity data based on agent-supervisor.md
const mockActivities: ActivityEvent[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    agentId: 'code-agent',
    agentName: 'Code Agent',
    emoji: '💻',
    type: 'task_started',
    title: 'Building ARIA Mission Control Dashboard',
    description: 'Phase 1 - Core dashboard with agent status grid',
    status: 'info',
    cost: 1.25
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    agentId: 'harry',
    agentName: 'Harry',
    emoji: '🎯',
    type: 'task_completed',
    title: 'Daily Strategic Update Generated',
    description: '5 validated upgrades delivered, strategic intelligence ready',
    status: 'success',
    duration: 1000 * 60 * 1.5, // 1.5 minutes
    cost: 2.15
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 1000 * 60 * 25), // 25 minutes ago
    agentId: 'soma',
    agentName: 'SOMA',
    emoji: '🏦',
    type: 'heartbeat',
    title: 'Heartbeat Check',
    description: 'Processing 8 active loan applications',
    status: 'success'
  },
  {
    id: '4',
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    agentId: 'main',
    agentName: 'CAESR',
    emoji: '⚡',
    type: 'milestone',
    title: 'Supabase Blog Setup Complete',
    description: 'Blog automation system ready for deployment',
    status: 'success',
    duration: 1000 * 60 * 4.5, // 4.5 minutes
    cost: 0.85
  },
  {
    id: '5',
    timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    agentId: 'competitive-intel',
    agentName: 'Competitive Intel',
    emoji: '🕵️',
    type: 'task_completed',
    title: 'Competitor Analysis Update',
    description: 'Analyzed 12 competitors across fintech space',
    status: 'success',
    duration: 1000 * 60 * 15, // 15 minutes
    cost: 3.40
  },
  {
    id: '6',
    timestamp: new Date(Date.now() - 1000 * 60 * 75), // 75 minutes ago
    agentId: 'legal-monitor',
    agentName: 'Legal Monitor',
    emoji: '⚖️',
    type: 'task_started',
    title: 'Compliance Review',
    description: 'Monitoring regulatory updates for mortgage industry',
    status: 'info',
    cost: 0.65
  },
  {
    id: '7',
    timestamp: new Date(Date.now() - 1000 * 60 * 90), // 90 minutes ago
    agentId: 'research-dev',
    agentName: 'Research Dev',
    emoji: '🔬',
    type: 'communication',
    title: 'Agent-to-Agent Message',
    description: 'Collaborated with Code Agent on tech stack analysis',
    status: 'info'
  },
  {
    id: '8',
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    agentId: 'soma',
    agentName: 'SOMA',
    emoji: '🏦',
    type: 'error',
    title: 'API Rate Limit Hit',
    description: 'External service rate limit reached, implementing backoff',
    status: 'warning'
  }
]

function getEventTypeIcon(type: ActivityEvent['type']) {
  switch (type) {
    case 'task_completed':
      return '✅'
    case 'task_started':
      return '🚀'
    case 'error':
      return '❌'
    case 'milestone':
      return '🎯'
    case 'communication':
      return '💬'
    case 'heartbeat':
      return '💓'
    default:
      return '📝'
  }
}

function getStatusColor(status?: ActivityEvent['status']) {
  switch (status) {
    case 'success':
      return 'border-green-500/30 bg-green-500/10'
    case 'warning':
      return 'border-yellow-500/30 bg-yellow-500/10'
    case 'error':
      return 'border-red-500/30 bg-red-500/10'
    case 'info':
    default:
      return 'border-blue-500/30 bg-blue-500/10'
  }
}

function formatTimeAgo(date: Date) {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)

  if (diffSecs < 60) return `${diffSecs}s ago`
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return date.toLocaleDateString()
}

function formatDuration(ms?: number) {
  if (!ms) return null
  
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)

  if (hours > 0) return `${hours}h ${minutes % 60}m`
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`
  return `${seconds}s`
}

export function ActivityFeed() {
  const [activities, setActivities] = useState<ActivityEvent[]>(mockActivities)
  const [filter, setFilter] = useState<ActivityEvent['type'] | 'all'>('all')

  // Simulate new activities
  useEffect(() => {
    const interval = setInterval(() => {
      // Occasionally add a new activity (10% chance every 30 seconds)
      if (Math.random() < 0.1) {
        const newActivity: ActivityEvent = {
          id: Date.now().toString(),
          timestamp: new Date(),
          agentId: 'soma',
          agentName: 'SOMA',
          emoji: '🏦',
          type: 'heartbeat',
          title: 'Heartbeat Check',
          description: `Processing ${Math.floor(Math.random() * 15) + 1} active requests`,
          status: 'success'
        }
        
        setActivities(prev => [newActivity, ...prev].slice(0, 50)) // Keep last 50
      }
    }, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === filter)

  const taskCount = activities.filter(a => a.type === 'task_completed').length
  const errorCount = activities.filter(a => a.status === 'error' || a.status === 'warning').length

  return (
    <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          📈 Activity Feed
        </h3>
        <div className="flex items-center gap-2">
          <div className="text-xs text-green-400">
            {taskCount} completed
          </div>
          {errorCount > 0 && (
            <div className="text-xs text-red-400">
              {errorCount} issues
            </div>
          )}
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {['all', 'task_completed', 'task_started', 'milestone', 'communication', 'error'].map((filterType) => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType as any)}
            className={`px-3 py-1 text-xs rounded-full transition-all ${
              filter === filterType
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
            }`}
          >
            {filterType.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Activity List */}
      <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
        {filteredActivities.slice(0, 20).map((activity) => (
          <div
            key={activity.id}
            className={`p-3 rounded-xl border transition-all hover:bg-white/10 ${getStatusColor(activity.status)}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm">{activity.emoji}</span>
                <span className="text-xs">{getEventTypeIcon(activity.type)}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-medium text-white line-clamp-1">
                    {activity.title}
                  </h4>
                  <div className="text-xs text-slate-400 whitespace-nowrap">
                    {formatTimeAgo(activity.timestamp)}
                  </div>
                </div>
                
                {activity.description && (
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    {activity.description}
                  </p>
                )}
                
                <div className="flex items-center gap-3 mt-2">
                  <div className="text-xs text-slate-400">
                    {activity.agentName}
                  </div>
                  
                  {activity.duration && (
                    <div className="text-xs text-slate-400">
                      ⏱️ {formatDuration(activity.duration)}
                    </div>
                  )}
                  
                  {activity.cost && (
                    <div className="text-xs text-slate-400">
                      💰 ${activity.cost.toFixed(2)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          No activities found for the selected filter.
        </div>
      )}

      {/* Stats Footer */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="text-xs text-slate-400 text-center">
          Showing {Math.min(20, filteredActivities.length)} of {filteredActivities.length} events
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
        }
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
      `}</style>
    </div>
  )
}