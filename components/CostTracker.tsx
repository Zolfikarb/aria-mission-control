'use client'

import { useState, useEffect } from 'react'

interface CostData {
  provider: string
  model: string
  tokensToday: number
  costToday: number
  tokensMonth: number
  costMonth: number
  avgCostPerToken: number
  color: string
}

interface AgentCost {
  agentId: string
  name: string
  emoji: string
  tokensToday: number
  costToday: number
  efficiency: number // tokens per dollar
}

// Mock cost data
const mockCostData: CostData[] = [
  {
    provider: 'Anthropic',
    model: 'Claude Sonnet 4',
    tokensToday: 245670,
    costToday: 32.75,
    tokensMonth: 4567890,
    costMonth: 578.90,
    avgCostPerToken: 0.000133,
    color: 'orange'
  },
  {
    provider: 'Anthropic',
    model: 'Claude Haiku',
    tokensToday: 89340,
    costToday: 4.47,
    tokensMonth: 1234567,
    costMonth: 61.73,
    avgCostPerToken: 0.00005,
    color: 'blue'
  },
  {
    provider: 'OpenAI',
    model: 'GPT-4',
    tokensToday: 12450,
    costToday: 8.73,
    tokensMonth: 234567,
    costMonth: 164.20,
    avgCostPerToken: 0.0007,
    color: 'green'
  }
]

const mockAgentCosts: AgentCost[] = [
  {
    agentId: 'code-agent',
    name: 'Code Agent',
    emoji: '💻',
    tokensToday: 67890,
    costToday: 9.05,
    efficiency: 7500 // tokens per dollar
  },
  {
    agentId: 'main',
    name: 'CAESR',
    emoji: '⚡',
    tokensToday: 45230,
    costToday: 6.03,
    efficiency: 7500
  },
  {
    agentId: 'soma',
    name: 'SOMA',
    emoji: '🏦',
    tokensToday: 23100,
    costToday: 3.08,
    efficiency: 7500
  },
  {
    agentId: 'research-dev',
    name: 'Research Dev',
    emoji: '🔬',
    tokensToday: 19400,
    costToday: 2.59,
    efficiency: 7500
  },
  {
    agentId: 'competitive-intel',
    name: 'Competitive Intel',
    emoji: '🕵️',
    tokensToday: 15600,
    costToday: 2.08,
    efficiency: 7500
  }
]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function formatTokens(tokens: number) {
  if (tokens >= 1000000) {
    return (tokens / 1000000).toFixed(1) + 'M'
  }
  if (tokens >= 1000) {
    return (tokens / 1000).toFixed(1) + 'K'
  }
  return tokens.toString()
}

function getProviderColor(provider: string, model: string) {
  if (provider === 'Anthropic') {
    if (model.includes('Sonnet')) return 'orange'
    if (model.includes('Haiku')) return 'blue'
    return 'purple'
  }
  if (provider === 'OpenAI') return 'green'
  return 'gray'
}

export function CostTracker() {
  const [costData, setCostData] = useState<CostData[]>(mockCostData)
  const [agentCosts, setAgentCosts] = useState<AgentCost[]>(mockAgentCosts)
  const [selectedView, setSelectedView] = useState<'models' | 'agents'>('models')

  // Simulate real-time cost updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCostData(prevData =>
        prevData.map(data => ({
          ...data,
          tokensToday: data.tokensToday + Math.floor(Math.random() * 1000),
          costToday: data.costToday + (Math.random() * 0.5),
        }))
      )
      
      setAgentCosts(prevCosts =>
        prevCosts.map(cost => ({
          ...cost,
          tokensToday: cost.tokensToday + Math.floor(Math.random() * 500),
          costToday: cost.costToday + (Math.random() * 0.2),
        }))
      )
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const totalCostToday = costData.reduce((sum, data) => sum + data.costToday, 0)
  const totalCostMonth = costData.reduce((sum, data) => sum + data.costMonth, 0)
  const totalTokensToday = costData.reduce((sum, data) => sum + data.tokensToday, 0)
  const avgCostPerToken = totalCostToday / totalTokensToday

  // Estimate monthly cost based on daily usage
  const estimatedMonthly = totalCostToday * 30
  const budgetLimit = 1000 // $1000 monthly budget
  const budgetUsage = (totalCostMonth / budgetLimit) * 100

  return (
    <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          💰 Cost Tracker
        </h3>
        <div className="flex bg-white/10 rounded-lg p-1">
          <button
            onClick={() => setSelectedView('models')}
            className={`px-3 py-1 text-xs rounded transition-all ${
              selectedView === 'models'
                ? 'bg-blue-500 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Models
          </button>
          <button
            onClick={() => setSelectedView('agents')}
            className={`px-3 py-1 text-xs rounded transition-all ${
              selectedView === 'agents'
                ? 'bg-blue-500 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Agents
          </button>
        </div>
      </div>

      {/* Cost Summary */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <div className="text-2xl font-bold text-blue-400">{formatCurrency(totalCostToday)}</div>
          <div className="text-xs text-blue-300">Today</div>
        </div>
        <div className="text-center p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
          <div className="text-2xl font-bold text-purple-400">{formatCurrency(totalCostMonth)}</div>
          <div className="text-xs text-purple-300">This Month</div>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>Monthly Budget Usage</span>
          <span>{budgetUsage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              budgetUsage > 80 ? 'bg-red-400' :
              budgetUsage > 60 ? 'bg-yellow-400' : 'bg-green-400'
            }`}
            style={{ width: `${Math.min(100, budgetUsage)}%` }}
          />
        </div>
        <div className="text-xs text-slate-400 mt-1">
          Budget: {formatCurrency(budgetLimit)} | Projected: {formatCurrency(estimatedMonthly)}
        </div>
      </div>

      {/* Models/Agents View */}
      {selectedView === 'models' ? (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-300">By Model</h4>
          {costData.map((data, index) => {
            const percentage = (data.costToday / totalCostToday) * 100
            
            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full bg-${data.color}-400`} />
                  <div>
                    <div className="text-sm font-medium text-white">{data.model}</div>
                    <div className="text-xs text-slate-400">{data.provider}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-white">
                    {formatCurrency(data.costToday)}
                  </div>
                  <div className="text-xs text-slate-400">
                    {formatTokens(data.tokensToday)} tokens
                  </div>
                  <div className="text-xs text-slate-500">
                    {percentage.toFixed(1)}%
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-300">By Agent</h4>
          {agentCosts.map((cost) => (
            <div
              key={cost.agentId}
              className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{cost.emoji}</span>
                <div>
                  <div className="text-sm font-medium text-white">{cost.name}</div>
                  <div className="text-xs text-slate-400">
                    {cost.efficiency.toLocaleString()} tokens/$
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-white">
                  {formatCurrency(cost.costToday)}
                </div>
                <div className="text-xs text-slate-400">
                  {formatTokens(cost.tokensToday)} tokens
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Rate Info */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="text-xs text-slate-400 text-center">
          Avg: ${(avgCostPerToken * 1000).toFixed(4)}/1K tokens
        </div>
      </div>
    </div>
  )
}