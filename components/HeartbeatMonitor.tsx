'use client'

import { useState, useEffect } from 'react'

interface HeartbeatStatus {
  agentId: string
  name: string
  emoji: string
  nextHeartbeat: Date
  interval: number // seconds
  lastHeartbeat: Date
  status: 'healthy' | 'warning' | 'critical'
  missedHeartbeats: number
}

// Mock heartbeat data
const mockHeartbeats: HeartbeatStatus[] = [
  {
    agentId: 'main',
    name: 'CAESR',
    emoji: '⚡',
    nextHeartbeat: new Date(Date.now() + 1000 * 60 * 3), // 3 minutes from now
    interval: 300, // 5 minutes
    lastHeartbeat: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    status: 'healthy',
    missedHeartbeats: 0
  },
  {
    agentId: 'harry',
    name: 'Harry',
    emoji: '🎯',
    nextHeartbeat: new Date(Date.now() + 1000 * 60 * 60 * 22), // Next daily update
    interval: 86400, // 24 hours
    lastHeartbeat: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    status: 'healthy',
    missedHeartbeats: 0
  },
  {
    agentId: 'soma',
    name: 'SOMA',
    emoji: '🏦',
    nextHeartbeat: new Date(Date.now() + 1000 * 60 * 8), // 8 minutes from now
    interval: 600, // 10 minutes
    lastHeartbeat: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    status: 'healthy',
    missedHeartbeats: 0
  },
  {
    agentId: 'code-agent',
    name: 'Code Agent',
    emoji: '💻',
    nextHeartbeat: new Date(Date.now() + 1000 * 60 * 2), // 2 minutes from now
    interval: 180, // 3 minutes
    lastHeartbeat: new Date(Date.now() - 1000 * 60 * 1), // 1 minute ago
    status: 'healthy',
    missedHeartbeats: 0
  },
  {
    agentId: 'legal-monitor',
    name: 'Legal Monitor',
    emoji: '⚖️',
    nextHeartbeat: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes from now
    interval: 900, // 15 minutes
    lastHeartbeat: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    status: 'warning',
    missedHeartbeats: 1
  }
]

function getStatusColor(status: HeartbeatStatus['status']) {
  switch (status) {
    case 'healthy':
      return 'text-green-400'
    case 'warning':
      return 'text-yellow-400'
    case 'critical':
      return 'text-red-400'
    default:
      return 'text-gray-400'
  }
}

function formatTimeUntil(date: Date) {
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  
  if (diffMs <= 0) return 'Overdue'
  
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffDays > 0) return `${diffDays}d ${diffHours % 24}h`
  if (diffHours > 0) return `${diffHours}h ${diffMins % 60}m`
  if (diffMins > 0) return `${diffMins}m ${diffSecs % 60}s`
  return `${diffSecs}s`
}

function formatInterval(seconds: number) {
  const minutes = seconds / 60
  const hours = minutes / 60
  const days = hours / 24

  if (days >= 1) return `${Math.floor(days)}d`
  if (hours >= 1) return `${Math.floor(hours)}h`
  return `${Math.floor(minutes)}m`
}

export function HeartbeatMonitor() {
  const [heartbeats, setHeartbeats] = useState<HeartbeatStatus[]>(mockHeartbeats)
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Simulate heartbeat updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartbeats(prevHeartbeats => 
        prevHeartbeats.map(hb => {
          const timeUntilNext = hb.nextHeartbeat.getTime() - Date.now()
          
          // Simulate missed heartbeats occasionally
          if (timeUntilNext <= 0 && Math.random() < 0.1) {
            return {
              ...hb,
              missedHeartbeats: hb.missedHeartbeats + 1,
              status: hb.missedHeartbeats > 2 ? 'critical' : 'warning' as const,
              nextHeartbeat: new Date(Date.now() + hb.interval * 1000)
            }
          }
          
          return hb
        })
      )
    }, 5000) // Check every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const healthyCount = heartbeats.filter(hb => hb.status === 'healthy').length
  const warningCount = heartbeats.filter(hb => hb.status === 'warning').length
  const criticalCount = heartbeats.filter(hb => hb.status === 'critical').length

  return (
    <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          💓 Heartbeat Monitor
        </h3>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-3 bg-green-500/10 rounded-xl border border-green-500/20">
          <div className="text-2xl font-bold text-green-400">{healthyCount}</div>
          <div className="text-xs text-green-300">Healthy</div>
        </div>
        <div className="text-center p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
          <div className="text-2xl font-bold text-yellow-400">{warningCount}</div>
          <div className="text-xs text-yellow-300">Warning</div>
        </div>
        <div className="text-center p-3 bg-red-500/10 rounded-xl border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">{criticalCount}</div>
          <div className="text-xs text-red-300">Critical</div>
        </div>
      </div>

      {/* Next Heartbeats */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-300 mb-2">Next Heartbeats</h4>
        {heartbeats
          .sort((a, b) => a.nextHeartbeat.getTime() - b.nextHeartbeat.getTime())
          .slice(0, 5)
          .map((heartbeat) => {
            const timeUntil = formatTimeUntil(heartbeat.nextHeartbeat)
            const isOverdue = heartbeat.nextHeartbeat.getTime() <= currentTime.getTime()
            
            return (
              <div
                key={heartbeat.agentId}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{heartbeat.emoji}</span>
                  <div>
                    <div className="text-sm font-medium text-white">{heartbeat.name}</div>
                    <div className="text-xs text-slate-400">
                      Every {formatInterval(heartbeat.interval)}
                      {heartbeat.missedHeartbeats > 0 && (
                        <span className="text-red-400 ml-2">
                          ({heartbeat.missedHeartbeats} missed)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-mono ${isOverdue ? 'text-red-400 animate-pulse' : getStatusColor(heartbeat.status)}`}>
                    {timeUntil}
                  </div>
                  <div className="text-xs text-slate-400">
                    {heartbeat.status}
                  </div>
                </div>
              </div>
            )
          })}
      </div>

      <div className="mt-4 text-xs text-slate-400 text-center">
        System time: {currentTime.toLocaleTimeString()}
      </div>
    </div>
  )
}