import { AriaAgentGrid } from '@/components/AriaAgentGrid'
import { ActivityFeed } from '@/components/ActivityFeed'
import { CostTracker } from '@/components/CostTracker'
import { HeartbeatMonitor } from '@/components/HeartbeatMonitor'

export default function MissionControl() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* Glassmorphism Header */}
      <div className="mb-8 backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              ⚡ ARIA Mission Control
            </h1>
            <p className="text-slate-300">Real-time agent monitoring and task orchestration</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono text-green-400">OPERATIONAL</div>
            <div className="text-sm text-slate-400">{new Date().toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Agent Grid (takes up 2/3) */}
        <div className="lg:col-span-2">
          <AriaAgentGrid />
        </div>

        {/* Right Column - Monitoring Panels */}
        <div className="space-y-6">
          <HeartbeatMonitor />
          <CostTracker />
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}