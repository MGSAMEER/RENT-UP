import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWallet, FaPlus, FaMoneyBillWave, FaHistory } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';
// import Loading from '../components/ui/Loading'; // Currently unused

const Wallet = () => {
  const [balance, setBalance] = useState(1200);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'add', amount: 500, date: '2024-07-10' },
    { id: 2, type: 'deduct', amount: 200, date: '2024-07-09' },
    { id: 3, type: 'add', amount: 900, date: '2024-07-05' },
  ]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAddFunds = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError('Enter a valid amount');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setBalance(prev => prev + Number(amount));
      setTransactions([
        { id: Date.now(), type: 'add', amount: Number(amount), date: new Date().toISOString().slice(0, 10) },
        ...transactions,
      ]);
      setAmount('');
      setSuccess('Funds added successfully!');
      setLoading(false);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="wallet-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <ModernCard style={{ maxWidth: 500, margin: '0 auto', marginBottom: 32, padding: 32, textAlign: 'center' }}>
        <FaWallet size={48} style={{ marginBottom: 16, color: 'var(--primary)' }} />
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Wallet Balance</h2>
        <div style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>${balance}</div>
        <form onSubmit={handleAddFunds} style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
          <ModernInput
            label="Amount"
            type="number"
            min={1}
            value={amount}
            onChange={e => setAmount(e.target.value)}
            style={{ width: 120 }}
            required
          />
          <ModernButton type="submit" variant="primary" loading={loading} style={{ minWidth: 120 }}>
            <FaPlus style={{ marginRight: 6 }} /> Add Funds
          </ModernButton>
        </form>
        {error && <div style={{ color: 'red', fontSize: 14 }}>{error}</div>}
        {success && <div style={{ color: 'green', fontSize: 14 }}>{success}</div>}
      </ModernCard>
      <ModernCard style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
        <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}><FaHistory style={{ marginRight: 8 }} /> Transaction History</h3>
        <div style={{ maxHeight: 320, overflowY: 'auto' }}>
          {transactions.length === 0 ? (
            <div style={{ color: 'var(--text-secondary)' }}>No transactions yet.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <th style={{ padding: 8, textAlign: 'left' }}>Type</th>
                  <th style={{ padding: 8, textAlign: 'right' }}>Amount</th>
                  <th style={{ padding: 8, textAlign: 'center' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(tx => (
                  <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <td style={{ padding: 8 }}>
                      {tx.type === 'add' ? <FaMoneyBillWave color="#4ade80" style={{ marginRight: 6 }} /> : <FaMoneyBillWave color="#f87171" style={{ marginRight: 6 }} />}
                      {tx.type === 'add' ? 'Added' : 'Deducted'}
                    </td>
                    <td style={{ padding: 8, textAlign: 'right', color: tx.type === 'add' ? '#4ade80' : '#f87171', fontWeight: 600 }}>
                      {tx.type === 'add' ? '+' : '-'}${tx.amount}
                    </td>
                    <td style={{ padding: 8, textAlign: 'center' }}>{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </ModernCard>
    </motion.div>
  );
};

export default Wallet;
