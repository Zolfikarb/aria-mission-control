'use client'

import { useState, useEffect } from 'react'

interface AgentStatus {
  id: string
  name: string
  emoji: string
  status: 'active' | 'idle' | 'working' | 'blocked'
  bandwidth: number // percentage
  currentTask?: string | null
  lastSeen: Date
  tokenUsage: number
  sessionCount: number
}

// Mock agent data based on clawdbot.json
const mockAgents: AgentStatus[] = [
  {
    id: 'main',
    name: 'CAESR',
    emoji: '⚡',
    status: 'active',
    bandwidth: 85,
    currentTask: 'Coordinating mission control build',
    lastSeen: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    tokenUsage: 45230,
    sessionCount: 12
  },
  {
    id: 'harry',
    name: 'Harry',
    emoji: '🎯',
    status: 'idle',
    bandwidth: 15,
    currentTask: 'Strategic analysis complete',
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    tokenUsage: 12450,
    sessionCount: 1
  },
  {
    id: 'soma',
    name: 'SOMA',
    emoji: '🏦',
    status: 'working',
    bandwidth: 60,
    currentTask: 'Processing loan applications',
    lastSeen: new Date(Date.now() - 1000 * 30), // 30 seconds ago
    tokenUsage: 23100,
    sessionCount: 8
  },
  {
    id: 'cash-optimizer',
    name: 'Cash Optimizer',
    emoji: '💰',
    status: 'idle',
    bandwidth: 5,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    tokenUsage: 3200,
    sessionCount: 2
  },
  {
    id: 'code-agent',
    name: 'Code Agent',
    emoji: '💻',
    status: 'working',
    bandwidth: 95,
    currentTask: 'Building mission control dashboard',
    lastSeen: new Date(Date.now() - 1000 * 5), // 5 seconds ago
    tokenUsage: 67890,
    sessionCount: 15
  },
  {
    id: 'code-agent-2',
    name: 'Code Agent 2',
    emoji: '🔍',
    status: 'idle',
    bandwidth: 20,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    tokenUsage: 8900,
    sessionCount: 3
  },
  {
    id: 'code-agent-3',
    name: 'Code Agent 3',
    emoji: '🚀',
    status: 'idle',
    bandwidth: 10,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    tokenUsage: 5600,
    sessionCount: 2
  },
  {
    id: 'competitive-intel',
    name: 'Competitive Intel',
    emoji: '🕵️',
    status: 'working',
    bandwidth: 40,
    currentTask: 'Monitoring competitor analysis',
    lastSeen: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    tokenUsage: 15600,
    sessionCount: 6
  },
  {
    id: 'gtm-agent',
    name: 'GTM Agent',
    emoji: '📈',
    status: 'idle',
    bandwidth: 25,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    tokenUsage: 9800,
    sessionCount: 4
  },
  {
    id: 'instagram-scout',
    name: 'Instagram Scout',
    emoji: '📸',
    status: 'idle',
    bandwidth: 8,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
    tokenUsage: 4200,
    sessionCount: 2
  },
  {
    id: 'lana',
    name: 'Lana',
    emoji: '💼',
    status: 'idle',
    bandwidth: 12,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
    tokenUsage: 6700,
    sessionCount: 3
  },
  {
    id: 'legal-monitor',
    name: 'Legal Monitor',
    emoji: '⚖️',
    status: 'working',
    bandwidth: 30,
    currentTask: 'Reviewing compliance updates',
    lastSeen: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    tokenUsage: 11200,
    sessionCount: 5
  },
  {
    id: 'ma-sourcing',
    name: 'M&A Sourcing',
    emoji: '🤝',
    status: 'idle',
    bandwidth: 18,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    tokenUsage: 7800,
    sessionCount: 3
  },
  {
    id: 'outreach-agent',
    name: 'Outreach Agent',
    emoji: '📧',
    status: 'idle',
    bandwidth: 22,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    tokenUsage: 8900,
    sessionCount: 4
  },
  {
    id: 'research-dev',
    name: 'Research Dev',
    emoji: '🔬',
    status: 'working',
    bandwidth: 55,
    currentTask: 'Tech stack analysis',
    lastSeen: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    tokenUsage: 19400,
    sessionCount: 7
  },
  {
    id: 'research-marketing',
    name: 'Research Marketing',
    emoji: '📊',
    status: 'idle',
    bandwidth: 28,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 40), // 40 minutes ago
    tokenUsage: 12600,
    sessionCount: 5
  },
  {
    id: 'research-ux',
    name: 'Research UX',
    emoji: '👥',
    status: 'idle',
    bandwidth: 15,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 25), // 25 minutes ago
    tokenUsage: 8100,
    sessionCount: 4
  },
  {
    id: 'uiux-agent',
    name: 'UI/UX Agent',
    emoji: '🎨',
    status: 'idle',
    bandwidth: 20,
    currentTask: null,
    lastSeen: new Date(Date.now() - 1000 * 60 * 35), // 35 minutes ago
    tokenUsage: 9300,
    sessionCount: 4
  }
]

function getStatusColor(status: AgentStatus['status']) {
  switch (status) {
    case 'active':
      return 'bg-green-500'
    case 'working':
      return 'bg-blue-500'
    case 'idle':
      return 'bg-yellow-500'
    case 'blocked':
      return 'bg-red-500'
    default:
      return 'bg-gray-500'
  }
}

function getBandwidthColor(bandwidth: number) {
  if (bandwidth >= 80) return 'bg-red-400'
  if (bandwidth >= 50) return 'bg-yellow-400'
  if (bandwidth >= 20) return 'bg-blue-400'
  return 'bg-green-400'
}

function formatTimeAgo(date: Date) {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)

  if (diffSecs < 60) return `${diffSecs}s ago`
  if (diffMins < 60) return `${diffMins}m ago`
  return `${diffHours}h ago`
}

export function AriaAgentGrid() {
  const [agents, setAgents] = useState<AgentStatus[]>(mockAgents)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prevAgents => 
        prevAgents.map(agent => ({
          ...agent,
          bandwidth: Math.max(0, Math.min(100, agent.bandwidth + (Math.random() - 0.5) * 10)),
          tokenUsage: agent.tokenUsage + Math.floor(Math.random() * 100),
        }))
      )
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Agent Status Grid</h2>
        <div className="text-sm text-slate-300">
          {agents.filter(a => a.status === 'working' || a.status === 'active').length} / {agents.length} active
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20 p-4 hover:bg-white/15 transition-all duration-300"
          >
            {/* Agent Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{agent.emoji}</span>
                <div>
                  <h3 className="font-semibold text-white text-sm">{agent.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)} animate-pulse`} />
                    <span className="text-xs text-slate-300 capitalize">{agent.status}</span>
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-400">
                {formatTimeAgo(agent.lastSeen)}
              </div>
            </div>

            {/* Current Task */}
            {agent.currentTask && (
              <div className="mb-3">
                <p className="text-xs text-slate-300 line-clamp-2">{agent.currentTask}</p>
              </div>
            )}

            {/* Bandwidth Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Bandwidth</span>
                <span>{agent.bandwidth}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${getBandwidthColor(agent.bandwidth)}`}
                  style={{ width: `${agent.bandwidth}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="flex justify-between text-xs text-slate-400">
              <span>{agent.tokenUsage.toLocaleString()} tokens</span>
              <span>{agent.sessionCount} sessions</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}