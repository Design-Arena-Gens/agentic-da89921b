'use client'

import { useState } from 'react'
import Dashboard from '@/components/Dashboard'
import MerchantPanel from '@/components/MerchantPanel'
import PaymentForm from '@/components/PaymentForm'
import ProcessorConfig from '@/components/ProcessorConfig'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'payment' | 'merchants' | 'processors'>('dashboard')

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                🛡️ AegisPay
              </h1>
              <p className="text-blue-200">Smart Payment Gateway with Multi-Processor Routing</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('payment')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'payment'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Process Payment
              </button>
              <button
                onClick={() => setActiveTab('merchants')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'merchants'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Merchants
              </button>
              <button
                onClick={() => setActiveTab('processors')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'processors'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Processors
              </button>
            </div>
          </div>
        </header>

        <div className="mt-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'payment' && <PaymentForm />}
          {activeTab === 'merchants' && <MerchantPanel />}
          {activeTab === 'processors' && <ProcessorConfig />}
        </div>
      </div>
    </main>
  )
}
