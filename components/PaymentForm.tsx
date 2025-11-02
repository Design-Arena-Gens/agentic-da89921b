'use client'

import { useState, useEffect } from 'react'
import { store } from '@/lib/store'
import { Merchant, Transaction } from '@/lib/types'

export default function PaymentForm() {
  const [merchants, setMerchants] = useState<Merchant[]>([])
  const [selectedMerchant, setSelectedMerchant] = useState('')
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [customerEmail, setCustomerEmail] = useState('')
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string; transaction?: Transaction } | null>(null)

  useEffect(() => {
    setMerchants(store.getMerchants())
  }, [])

  const processPayment = async () => {
    if (!selectedMerchant || !amount || !customerEmail) {
      setResult({ success: false, message: 'Please fill all fields' })
      return
    }

    setProcessing(true)
    setResult(null)

    // Simulate smart routing
    await new Promise(resolve => setTimeout(resolve, 800))

    const amountNum = parseFloat(amount)
    const merchant = store.getMerchant(selectedMerchant)

    if (!merchant) {
      setResult({ success: false, message: 'Merchant not found' })
      setProcessing(false)
      return
    }

    // Smart routing algorithm
    const processor = store.selectProcessor(amountNum, currency, selectedMerchant)

    if (!processor) {
      setResult({ success: false, message: 'No available processor. All processors at capacity.' })
      setProcessing(false)
      return
    }

    // Create transaction with routing status
    const transaction = store.addTransaction({
      merchantId: selectedMerchant,
      merchantName: merchant.name,
      amount: amountNum,
      currency,
      status: 'routing',
      processorId: processor.id,
      processorName: processor.name,
      timestamp: new Date(),
      customerEmail,
      routingAttempts: 1
    })

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1200))

    // Simulate success/failure based on processor success rate
    const isSuccess = Math.random() * 100 < processor.successRate

    store.updateTransaction(transaction.id, {
      status: isSuccess ? 'success' : 'failed'
    })

    setResult({
      success: isSuccess,
      message: isSuccess
        ? `Payment processed successfully via ${processor.name}!`
        : `Payment failed. Processor: ${processor.name}`,
      transaction: store.getTransactions().find(t => t.id === transaction.id)
    })

    setProcessing(false)

    if (isSuccess) {
      // Reset form
      setAmount('')
      setCustomerEmail('')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Process Payment</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Merchant
            </label>
            <select
              value={selectedMerchant}
              onChange={(e) => setSelectedMerchant(e.target.value)}
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              disabled={processing}
            >
              <option value="">Select merchant...</option>
              {merchants.filter(m => m.active).map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} (Success Rate: {m.successRate}%)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Amount
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                disabled={processing}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                disabled={processing}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Customer Email
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="customer@example.com"
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              disabled={processing}
            />
          </div>

          <button
            onClick={processPayment}
            disabled={processing || !selectedMerchant || !amount || !customerEmail}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors"
          >
            {processing ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </span>
            ) : (
              'Process Payment'
            )}
          </button>

          {result && (
            <div className={`p-4 rounded-lg ${result.success ? 'bg-green-900/30 border border-green-500/50' : 'bg-red-900/30 border border-red-500/50'}`}>
              <div className={`font-medium ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                {result.message}
              </div>
              {result.transaction && (
                <div className="mt-2 text-sm text-slate-300 space-y-1">
                  <div>Transaction ID: <span className="font-mono">{result.transaction.id}</span></div>
                  <div>Processor: {result.transaction.processorName}</div>
                  <div>Amount: {result.transaction.amount} {result.transaction.currency}</div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
          <div className="text-sm text-blue-300">
            <strong>Smart Routing:</strong> The system automatically selects the best payment processor based on:
            <ul className="mt-2 ml-4 space-y-1">
              <li>• Transaction amount and currency</li>
              <li>• Processor success rates and availability</li>
              <li>• Daily limits and current usage</li>
              <li>• Configured routing rules</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
