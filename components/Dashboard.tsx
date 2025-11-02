'use client'

import { useEffect, useState } from 'react'
import { store } from '@/lib/store'
import { Transaction } from '@/lib/types'
import { format } from 'date-fns'

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [stats, setStats] = useState({
    totalVolume: 0,
    totalTransactions: 0,
    successRate: 0,
    activeProcessors: 0
  })

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 5000)
    return () => clearInterval(interval)
  }, [])

  const loadData = () => {
    const txs = store.getTransactions()
    setTransactions(txs.slice(0, 10))

    const processors = store.getProcessors()
    const merchants = store.getMerchants()

    const totalVolume = txs.reduce((sum, t) => sum + (t.status === 'success' ? t.amount : 0), 0)
    const successCount = txs.filter(t => t.status === 'success').length
    const successRate = txs.length > 0 ? (successCount / txs.length) * 100 : 0

    setStats({
      totalVolume,
      totalTransactions: txs.length,
      successRate,
      activeProcessors: processors.filter(p => p.active).length
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-400'
      case 'failed': return 'text-red-400'
      case 'pending': return 'text-yellow-400'
      case 'routing': return 'text-blue-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-900/30'
      case 'failed': return 'bg-red-900/30'
      case 'pending': return 'bg-yellow-900/30'
      case 'routing': return 'bg-blue-900/30'
      default: return 'bg-gray-900/30'
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
          <div className="text-sm text-slate-400 mb-1">Total Volume</div>
          <div className="text-3xl font-bold text-white">
            ${stats.totalVolume.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
          <div className="text-sm text-slate-400 mb-1">Transactions</div>
          <div className="text-3xl font-bold text-white">{stats.totalTransactions}</div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
          <div className="text-sm text-slate-400 mb-1">Success Rate</div>
          <div className="text-3xl font-bold text-green-400">
            {stats.successRate.toFixed(1)}%
          </div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
          <div className="text-sm text-slate-400 mb-1">Active Processors</div>
          <div className="text-3xl font-bold text-blue-400">{stats.activeProcessors}</div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left p-4 text-sm font-medium text-slate-400">ID</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Merchant</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Processor</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Status</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Time</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                  <td className="p-4 text-sm text-slate-300 font-mono">{tx.id.slice(0, 12)}...</td>
                  <td className="p-4 text-sm text-slate-300">{tx.merchantName}</td>
                  <td className="p-4 text-sm text-white font-medium">
                    {tx.amount.toFixed(2)} {tx.currency}
                  </td>
                  <td className="p-4 text-sm text-slate-300">{tx.processorName}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBg(tx.status)} ${getStatusColor(tx.status)}`}>
                      {tx.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-400">
                    {format(tx.timestamp, 'HH:mm:ss')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {transactions.length === 0 && (
            <div className="p-8 text-center text-slate-400">
              No transactions yet. Process your first payment to see data.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
