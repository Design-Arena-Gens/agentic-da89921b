'use client'

import { useState, useEffect } from 'react'
import { store } from '@/lib/store'
import { Merchant } from '@/lib/types'

export default function MerchantPanel() {
  const [merchants, setMerchants] = useState<Merchant[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newMerchant, setNewMerchant] = useState({
    name: '',
    apiKey: ''
  })

  useEffect(() => {
    loadMerchants()
  }, [])

  const loadMerchants = () => {
    setMerchants(store.getMerchants())
  }

  const toggleMerchantStatus = (id: string) => {
    const merchant = merchants.find(m => m.id === id)
    if (merchant) {
      store.updateMerchant(id, { active: !merchant.active })
      loadMerchants()
    }
  }

  const addMerchant = () => {
    if (!newMerchant.name) return

    const apiKey = newMerchant.apiKey || `key_${newMerchant.name.toLowerCase().replace(/\s+/g, '_')}_${Math.random().toString(36).substr(2, 9)}`

    store.addMerchant({
      name: newMerchant.name,
      apiKey,
      active: true,
      balance: 0,
      totalTransactions: 0,
      successRate: 0
    })

    setNewMerchant({ name: '', apiKey: '' })
    setShowAddForm(false)
    loadMerchants()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Merchant Management</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
        >
          {showAddForm ? 'Cancel' : '+ Add Merchant'}
        </button>
      </div>

      {showAddForm && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">Add New Merchant</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Merchant Name
              </label>
              <input
                type="text"
                value={newMerchant.name}
                onChange={(e) => setNewMerchant({ ...newMerchant, name: e.target.value })}
                placeholder="Enter merchant name"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                API Key (optional - will be generated if empty)
              </label>
              <input
                type="text"
                value={newMerchant.apiKey}
                onChange={(e) => setNewMerchant({ ...newMerchant, apiKey: e.target.value })}
                placeholder="key_merchant_..."
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 font-mono text-sm"
              />
            </div>
            <button
              onClick={addMerchant}
              disabled={!newMerchant.name}
              className="bg-green-600 hover:bg-green-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium px-6 py-2 rounded-lg transition-colors"
            >
              Create Merchant
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {merchants.map((merchant) => (
          <div
            key={merchant.id}
            className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{merchant.name}</h3>
                <p className="text-xs text-slate-400 font-mono mt-1">{merchant.id}</p>
              </div>
              <button
                onClick={() => toggleMerchantStatus(merchant.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  merchant.active
                    ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50'
                    : 'bg-red-900/30 text-red-400 hover:bg-red-900/50'
                }`}
              >
                {merchant.active ? 'Active' : 'Inactive'}
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Balance</span>
                <span className="text-lg font-bold text-white">
                  ${merchant.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Transactions</span>
                <span className="text-sm font-medium text-slate-300">
                  {merchant.totalTransactions}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Success Rate</span>
                <span className="text-sm font-medium text-green-400">
                  {merchant.successRate.toFixed(1)}%
                </span>
              </div>

              <div className="pt-3 border-t border-slate-700">
                <div className="text-xs text-slate-500 mb-1">API Key</div>
                <div className="text-xs font-mono text-slate-400 bg-slate-900/50 p-2 rounded truncate">
                  {merchant.apiKey}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {merchants.length === 0 && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-12 text-center">
          <div className="text-slate-400 text-lg">No merchants yet</div>
          <div className="text-slate-500 text-sm mt-2">Add your first merchant to start processing payments</div>
        </div>
      )}
    </div>
  )
}
