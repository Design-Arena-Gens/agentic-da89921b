'use client'

import { useState, useEffect } from 'react'
import { store } from '@/lib/store'
import { PaymentProcessor } from '@/lib/types'

export default function ProcessorConfig() {
  const [processors, setProcessors] = useState<PaymentProcessor[]>([])

  useEffect(() => {
    loadProcessors()
    const interval = setInterval(loadProcessors, 3000)
    return () => clearInterval(interval)
  }, [])

  const loadProcessors = () => {
    setProcessors(store.getProcessors())
  }

  const toggleProcessor = (id: string) => {
    const processor = processors.find(p => p.id === id)
    if (processor) {
      store.updateProcessor(id, { active: !processor.active })
      loadProcessors()
    }
  }

  const getUsagePercentage = (processor: PaymentProcessor) => {
    return (processor.currentUsage / processor.dailyLimit) * 100
  }

  const getUsageColor = (percentage: number) => {
    if (percentage < 50) return 'bg-green-500'
    if (percentage < 80) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getProcessorIcon = (type: string) => {
    const icons: Record<string, string> = {
      stripe: '🔷',
      paypal: '💙',
      square: '⬛',
      adyen: '🟢',
      braintree: '🌳'
    }
    return icons[type] || '💳'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Payment Processors</h2>
        <div className="text-sm text-slate-400">
          Smart routing selects processors based on availability and performance
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {processors.map((processor) => (
          <div
            key={processor.id}
            className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{getProcessorIcon(processor.type)}</div>
                <div>
                  <h3 className="text-xl font-bold text-white">{processor.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-400">Priority: {processor.priority}</span>
                    <span className="text-xs text-slate-400">Fees: {processor.fees}%</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => toggleProcessor(processor.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  processor.active
                    ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50'
                    : 'bg-red-900/30 text-red-400 hover:bg-red-900/50'
                }`}
              >
                {processor.active ? 'Active' : 'Inactive'}
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="text-xs text-slate-400 mb-1">Success Rate</div>
                <div className="text-lg font-bold text-green-400">
                  {processor.successRate.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Avg Response</div>
                <div className="text-lg font-bold text-blue-400">
                  {processor.avgResponseTime}ms
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Daily Limit</div>
                <div className="text-lg font-bold text-white">
                  ${processor.dailyLimit.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Current Usage</div>
                <div className="text-lg font-bold text-yellow-400">
                  ${processor.currentUsage.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Usage: {getUsagePercentage(processor).toFixed(1)}%</span>
                <span>
                  ${(processor.dailyLimit - processor.currentUsage).toLocaleString()} remaining
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${getUsageColor(getUsagePercentage(processor))}`}
                  style={{ width: `${Math.min(getUsagePercentage(processor), 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 mb-2">Supported Countries</div>
              <div className="flex flex-wrap gap-2">
                {processor.countries.map((country) => (
                  <span
                    key={country}
                    className="px-2 py-1 bg-slate-700/50 text-slate-300 rounded text-xs"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-3">Smart Routing Algorithm</h3>
        <div className="text-sm text-blue-200 space-y-2">
          <p>The system uses intelligent routing to distribute payments across processors:</p>
          <ol className="ml-4 space-y-1">
            <li>1. Matches transaction against routing rules (amount, currency, merchant)</li>
            <li>2. Selects processors based on configured priority order</li>
            <li>3. Checks processor availability and daily limits</li>
            <li>4. Routes to first available processor meeting criteria</li>
            <li>5. Falls back to next processor if primary fails</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
