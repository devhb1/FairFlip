"use client"

import { useState } from "react"

export default function Home() {
  const [isFlipping, setIsFlipping] = useState(false)

  const handleFlip = () => {
    setIsFlipping(true)
    setTimeout(() => setIsFlipping(false), 1000)
  }

  const stats = [
    { label: "TOTAL FLIPS", value: "42,847", icon: "🪙", color: "primary" },
    { label: "WINS", value: "21,423", icon: "✓", color: "accent" },
    { label: "ENTROPY REQUESTS", value: "128,541", icon: "⚡", color: "primary" },
  ]

  const activities = [
    {
      timestamp: "2025-10-22 14:32:18",
      user: "HACKER_ELITE",
      action: "FLIPPED HEADS",
      amount: "+2.5 ETH",
      status: "WIN",
    },
    {
      timestamp: "2025-10-22 14:31:45",
      user: "CIPHER_GHOST",
      action: "FLIPPED TAILS",
      amount: "-1.2 ETH",
      status: "LOSS",
    },
    {
      timestamp: "2025-10-22 14:30:12",
      user: "NEON_PHANTOM",
      action: "FLIPPED HEADS",
      amount: "+5.0 ETH",
      status: "WIN",
    },
    {
      timestamp: "2025-10-22 14:29:33",
      user: "SHADOW_RUNNER",
      action: "FLIPPED TAILS",
      amount: "-3.8 ETH",
      status: "LOSS",
    },
    {
      timestamp: "2025-10-22 14:28:01",
      user: "CHROME_VIPER",
      action: "FLIPPED HEADS",
      amount: "+1.5 ETH",
      status: "WIN",
    },
  ]

  const leaders = [
    { rank: 1, user: "HACKER_ELITE", wins: 847, winRate: "68%" },
    { rank: 2, user: "CIPHER_GHOST", wins: 723, winRate: "64%" },
    { rank: 3, user: "NEON_PHANTOM", wins: 612, winRate: "61%" },
    { rank: 4, user: "SHADOW_RUNNER", wins: 541, winRate: "58%" },
    { rank: 5, user: "CHROME_VIPER", wins: 489, winRate: "55%" },
  ]

  const badges = ["👑", "🥈", "🥉", "⭐", "💫"]

  return (
    <main
      className="min-h-screen bg-background text-foreground"
      style={{
        backgroundImage: `
          linear-gradient(
            0deg,
            transparent 24%,
            rgba(34, 197, 94, 0.05) 25%,
            rgba(34, 197, 94, 0.05) 26%,
            transparent 27%,
            transparent 74%,
            rgba(34, 197, 94, 0.05) 75%,
            rgba(34, 197, 94, 0.05) 76%,
            transparent 77%,
            transparent
          ),
          linear-gradient(
            90deg,
            transparent 24%,
            rgba(34, 197, 94, 0.05) 25%,
            rgba(34, 197, 94, 0.05) 26%,
            transparent 27%,
            transparent 74%,
            rgba(34, 197, 94, 0.05) 75%,
            rgba(34, 197, 94, 0.05) 76%,
            transparent 77%,
            transparent
          )
        `,
        backgroundSize: "50px 50px",
      }}
    >
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
          {/* ASCII Logo */}
          <div
            className="mb-12 text-center font-sans text-xs leading-tight text-primary"
            style={{ textShadow: "0 0 10px var(--primary), 0 0 20px var(--primary), 0 0 30px var(--primary)" }}
          >
            <pre className="inline-block text-left">
              {`
  ███████╗ █████╗ ██╗██████╗ ███████╗██╗     ██╗██████╗ 
  ██╔════╝██╔══██╗██║██╔══██╗██╔════╝██║     ██║██╔══██╗
  █████╗  ███████║██║██████╔╝█████╗  ██║     ██║██████╔╝
  ██╔══╝  ██╔══██║██║██╔══██╗██╔══╝  ██║     ██║██╔═══╝ 
  ██║     ██║  ██║██║██║  ██║███████╗███████╗██║██║     
  ╚═╝     ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚══════╝╚══════╝╚═╝╚═╝     
`}
            </pre>
          </div>

          {/* Main Heading */}
          <h1
            className="text-center font-sans text-2xl md:text-4xl mb-6 text-primary px-8 py-4 inline-block transition-all duration-200"
            style={{
              border: "2px solid var(--primary)",
              boxShadow: "0 0 0 2px var(--background), 0 0 0 4px var(--primary)",
              textShadow: "0 0 10px var(--primary), 0 0 20px var(--primary), 0 0 30px var(--primary)",
            }}
          >
            FAIRFLIP
          </h1>

          <p
            className="text-center text-xs md:text-sm text-accent mb-12 max-w-2xl"
            style={{ textShadow: "0 0 10px var(--accent), 0 0 20px var(--accent), 0 0 30px var(--accent)" }}
          >
            {"> PROVABLY FAIR RANDOMNESS POWERED BY PYTH ENTROPY"}
          </p>

          <p className="text-center text-xs text-muted mb-12 max-w-2xl font-mono">
            {"[SYSTEM] Initializing quantum-grade randomness protocol..."}
            <br />
            {"[ENTROPY] Pyth Network integration: ACTIVE"}
            <br />
            {"[STATUS] Ready for on-chain coin flip operations"}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 mb-12">
            <button
              onClick={handleFlip}
              disabled={isFlipping}
              className="px-8 py-4 font-sans text-xs font-bold uppercase transition-all duration-200"
              style={{
                backgroundColor: "var(--background)",
                color: "var(--primary)",
                border: "2px solid var(--primary)",
                boxShadow: "0 0 0 2px var(--background), 0 0 0 4px var(--primary)",
                cursor: isFlipping ? "not-allowed" : "pointer",
                opacity: isFlipping ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 0 0 2px var(--background), 0 0 0 4px var(--primary), 0 0 20px rgba(34, 197, 94, 0.6)"
                e.currentTarget.style.transform = "scale(1.02)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 0 2px var(--background), 0 0 0 4px var(--primary)"
                e.currentTarget.style.transform = "scale(1)"
              }}
            >
              {isFlipping ? "⚡ FLIPPING..." : "🪙 FLIP COIN"}
            </button>
            <button
              className="px-8 py-4 font-sans text-xs font-bold uppercase transition-all duration-200"
              style={{
                backgroundColor: "var(--background)",
                color: "var(--accent)",
                border: "2px solid var(--accent)",
                boxShadow: "0 0 0 2px var(--background), 0 0 0 4px var(--accent)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 0 0 2px var(--background), 0 0 0 4px var(--accent), 0 0 20px rgba(6, 182, 212, 0.6)"
                e.currentTarget.style.transform = "scale(1.02)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 0 2px var(--background), 0 0 0 4px var(--accent)"
                e.currentTarget.style.transform = "scale(1)"
              }}
            >
              📊 VIEW LEADERBOARD
            </button>
          </div>

          {/* Status Indicators */}
          <div className="flex gap-4 text-xs font-mono text-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary animate-pulse"></span>
              <span>NETWORK: CONNECTED</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent animate-pulse"></span>
              <span>ENTROPY: READY</span>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, idx) => {
              const borderColor = stat.color === "primary" ? "var(--primary)" : "var(--accent)"
              const glowColor = stat.color === "primary" ? "rgba(34, 197, 94, 0.5)" : "rgba(6, 182, 212, 0.5)"
              const glowColorInset = stat.color === "primary" ? "rgba(34, 197, 94, 0.1)" : "rgba(6, 182, 212, 0.1)"

              return (
                <div
                  key={idx}
                  className="bg-card p-6 transition-all duration-200"
                  style={{
                    border: `2px solid ${borderColor}`,
                    boxShadow: `0 0 0 2px var(--background), 0 0 0 4px ${borderColor}, 0 0 20px ${glowColor}, inset 0 0 20px ${glowColorInset}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)"
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">{stat.icon}</span>
                    <span className={`text-xs font-mono ${stat.color === "primary" ? "text-primary" : "text-accent"}`}>
                      [{stat.color.toUpperCase()}]
                    </span>
                  </div>
                  <p className="text-xs font-mono text-muted mb-2">{stat.label}</p>
                  <p
                    className={`text-2xl font-sans font-bold ${stat.color === "primary" ? "text-primary" : "text-accent"}`}
                    style={{
                      textShadow:
                        stat.color === "primary"
                          ? "0 0 10px var(--primary), 0 0 20px var(--primary), 0 0 30px var(--primary)"
                          : "0 0 10px var(--accent), 0 0 20px var(--accent), 0 0 30px var(--accent)",
                    }}
                  >
                    {stat.value}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Activity Feed & Leaderboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Activity Feed */}
            <div
              className="lg:col-span-2 bg-card p-6"
              style={{
                border: "2px solid var(--border)",
                boxShadow: "0 0 0 2px var(--background), 0 0 0 4px var(--border)",
              }}
            >
              <h2
                className="text-sm font-sans font-bold text-primary mb-6 uppercase"
                style={{ textShadow: "0 0 10px var(--primary), 0 0 20px var(--primary), 0 0 30px var(--primary)" }}
              >
                {"> LIVE ACTIVITY FEED"}
              </h2>
              <div className="space-y-4">
                {activities.map((activity, idx) => {
                  const isWin = activity.status === "WIN"
                  const statusColor = isWin ? "text-primary" : "text-destructive"
                  const dotColor = isWin ? "bg-primary" : "bg-destructive"

                  return (
                    <div key={idx} className="flex gap-4 items-start font-mono text-xs">
                      <div className={`${dotColor} w-2 h-2 mt-1.5 flex-shrink-0`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="text-muted">[{activity.timestamp}]</span>
                            <span className="text-accent">{activity.user}</span>
                            <span className="text-foreground">{activity.action}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={statusColor}>{activity.amount}</span>
                            <span className={`${statusColor} font-bold`}>{activity.status}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Leaderboard */}
            <div
              className="bg-card p-6"
              style={{
                border: "2px solid var(--primary)",
                boxShadow: "0 0 0 2px var(--background), 0 0 0 4px var(--primary)",
              }}
            >
              <h2
                className="text-sm font-sans font-bold text-accent mb-6 uppercase"
                style={{ textShadow: "0 0 10px var(--accent), 0 0 20px var(--accent), 0 0 30px var(--accent)" }}
              >
                {"> TOP PLAYERS"}
              </h2>
              <div className="space-y-3">
                {leaders.map((leader) => {
                  const badge = badges[leader.rank - 1] || "•"

                  return (
                    <div
                      key={leader.rank}
                      className="bg-background p-3 transition-all duration-200"
                      style={{
                        border: "2px solid var(--border)",
                        boxShadow: "0 0 0 2px var(--background), 0 0 0 4px var(--border)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow =
                          "0 0 0 2px var(--background), 0 0 0 4px var(--border), 0 0 20px rgba(6, 182, 212, 0.5), inset 0 0 20px rgba(6, 182, 212, 0.1)"
                        e.currentTarget.style.transform = "scale(1.02)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "0 0 0 2px var(--background), 0 0 0 4px var(--border)"
                        e.currentTarget.style.transform = "scale(1)"
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="text-accent text-lg">{badge}</span>
                          <span className="text-muted">#{leader.rank}</span>
                          <span className="text-primary truncate">{leader.user}</span>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="text-accent">{leader.wins}W</span>
                          <span className="text-primary">{leader.winRate}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
