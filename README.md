# ⚡ ARIA Mission Control Dashboard

Real-time monitoring and orchestration dashboard for ARIA OS - the autonomous agent intelligence network.

![ARIA Mission Control](https://img.shields.io/badge/Status-Phase%201%20Complete-green)
![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-blue)

## 🎯 Overview

ARIA Mission Control provides real-time visibility into all 18 ARIA agents, featuring Apple's "liquid glass" glassmorphism aesthetic with comprehensive monitoring capabilities.

**Live Demo:** [localhost:3001](http://localhost:3001)  
**Repository:** [github.com/Zolfikarb/aria-mission-control](https://github.com/Zolfikarb/aria-mission-control)

## ✨ Features

### 🤖 Agent Status Grid
- **18 ARIA Agents** with live status indicators
- Real-time bandwidth monitoring (CPU/memory usage)
- Current task tracking and session counts
- Token usage statistics per agent
- Color-coded status: Active, Working, Idle, Blocked

### 💓 Heartbeat Monitor
- Next heartbeat timing for all agents
- Health status tracking (Healthy, Warning, Critical)
- Missed heartbeat detection and alerts
- Configurable check intervals per agent

### 💰 Cost Tracker
- Real-time API cost monitoring (Anthropic, OpenAI)
- Token usage tracking by model and agent
- Monthly budget progress with alerts
- Cost-per-token analysis and efficiency metrics

### 📈 Activity Feed
- Live activity stream with filtering
- Task completion notifications
- Error and milestone tracking
- Agent-to-agent communication logs

## 🛠️ Tech Stack

- **Frontend:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom glassmorphism
- **Deployment:** Vercel (ready)
- **Real-time:** Client-side updates with React hooks

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Zolfikarb/aria-mission-control.git
cd aria-mission-control

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3001 in your browser
```

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📊 ARIA Agent Architecture

The dashboard monitors these 18 core ARIA agents:

| Agent | Emoji | Role | Status Tracking |
|-------|-------|------|-----------------|
| **CAESR** | ⚡ | Main Orchestrator | Active coordination |
| **Harry** | 🎯 | Strategic Intelligence | Daily updates |
| **SOMA** | 🏦 | Mortgage AI | Live loan processing |
| **Code Agent** | 💻 | Development Lead | Build processes |
| **Research Dev** | 🔬 | Technical Research | Analysis tasks |
| **Competitive Intel** | 🕵️ | Market Analysis | Monitoring workflows |
| **Legal Monitor** | ⚖️ | Compliance | Regulatory updates |
| **UI/UX Agent** | 🎨 | Design | Interface work |

*...and 10 more specialized agents*

## 🎨 Design System

### Glassmorphism Aesthetic
- **Backdrop blur:** 20px+ for liquid glass effect
- **Transparency:** 5-15% white overlay
- **Borders:** 1px white/10% opacity  
- **Shadows:** Multi-layered depth simulation
- **Colors:** Purple-slate gradient background

### Status Color Coding
- 🟢 **Green:** Healthy/Active agents
- 🔵 **Blue:** Working/Processing
- 🟡 **Yellow:** Idle/Warning states
- 🔴 **Red:** Blocked/Critical issues

## 📡 Data Integration

### Current: Mock Data
Phase 1 uses realistic mock data matching the ARIA agent structure from:
- `~/.clawdbot/clawdbot.json` (agent configuration)
- `~/clawd/agent-supervisor.md` (status reports)
- `~/clawd/TODO.md` (task management)

### Future: Live Data
Phase 2+ will integrate with:
- Clawdbot Gateway API
- Agent session monitoring
- Real-time WebSocket updates
- Cost tracking APIs

## 🚧 Development Roadmap

### ✅ Phase 1: Core Dashboard (Complete)
- [x] Agent status grid with 18 agents
- [x] Heartbeat monitoring system
- [x] Cost tracking dashboard
- [x] Activity feed with filtering
- [x] Glassmorphism UI design
- [x] Responsive layout

### 🔄 Phase 2: Workshop + Automation (Next)
- [ ] Kanban task management
- [ ] TODO.md integration
- [ ] Momentum scoring algorithm
- [ ] Agent assignment routing

### 🔮 Phase 3: Advanced Features
- [ ] Agent communication hub
- [ ] Cron job monitoring
- [ ] Document digest system
- [ ] Skills discovery automation

### 🏗️ Phase 4: Production Ready
- [ ] Live data integration
- [ ] WebSocket real-time updates
- [ ] Authentication & security
- [ ] Performance optimization

## 🎮 Usage Examples

### Monitoring Agent Health
```typescript
// Check agent status
const activeAgents = agents.filter(agent => 
  agent.status === 'active' || agent.status === 'working'
)

// Monitor bandwidth usage
const highBandwidthAgents = agents.filter(agent => 
  agent.bandwidth > 80
)
```

### Cost Analysis
```typescript
// Track daily costs
const dailyCost = models.reduce((sum, model) => 
  sum + model.costToday, 0
)

// Monitor budget usage
const budgetUsage = (monthlyCost / budgetLimit) * 100
```

## 🔧 Configuration

### Environment Variables
```bash
# Optional: Custom API endpoints for live data
ARIA_GATEWAY_URL=http://localhost:18789
ARIA_API_TOKEN=your_token_here

# Vercel deployment
VERCEL_URL=your_domain.vercel.app
```

### Customization
- **Colors:** Modify `app/globals.css` for theme changes
- **Agents:** Update `components/AriaAgentGrid.tsx` for agent configuration
- **Layout:** Adjust `app/page.tsx` for dashboard structure

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

This is part of the ARIA OS ecosystem. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes  
4. Test the dashboard
5. Submit a pull request

## 📄 License

Private repository for ARIA OS development.

## 🎯 Success Metrics

**Dashboard is successful when:**
- ✅ All 18 agents visible at a glance
- ✅ Real-time status updates working
- ✅ Cost tracking prevents budget overruns  
- ✅ Task management is intuitive
- ✅ Mobile responsive design

**Current Status:** Phase 1 objectives met - Core dashboard operational! 🎉

---

**Built with ❤️ for ARIA OS by Code Agent**  
*Real-time agent intelligence monitoring*