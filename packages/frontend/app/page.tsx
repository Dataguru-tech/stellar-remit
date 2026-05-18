'use client';
import { useState } from 'react';

export default function Home() {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');

  async function sendRemittance() {
    if (!recipient || !amount) {
      setStatus('Please fill in all fields');
      return;
    }
    setStatus('Sending...');
    try {
      const res = await fetch('http://localhost:3001/api/transfers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, amount }),
      });
      const data = await res.json();
      setStatus('Transfer submitted! ID: ' + data.id);
    } catch (e) {
      setStatus('Backend not connected yet - UI working!');
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-slate-900 rounded-2xl">
        <h1 className="text-2xl font-semibold mb-2">StellarRemit</h1>
        <p className="text-slate-400 text-sm mb-6">Cross-border payments on Stellar</p>
        <div className="space-y-4">
          <input
            value={recipient}
            onChange={e => setRecipient(e.target.value)}
            placeholder="Recipient Stellar address"
            className="w-full p-3 bg-slate-800 rounded-xl text-sm outline-none focus:ring-1 focus:ring-violet-500"
          />
          <input
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Amount (USDC)"
            className="w-full p-3 bg-slate-800 rounded-xl text-sm outline-none focus:ring-1 focus:ring-violet-500"
          />
          <button
            onClick={sendRemittance}
            className="w-full py-3 bg-violet-600 rounded-xl hover:bg-violet-500 transition font-medium">
            Send via Escrow
          </button>
          {status && (
            <p className="text-sm text-center text-slate-400">{status}</p>
          )}
        </div>
      </div>
    </main>
  );
}
