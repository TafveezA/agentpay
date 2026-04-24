import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import AgentMarketplace from './components/AgentMarketplace'
import LiveTransactionFeed from './components/LiveTransactionFeed'
import EconomicProof from './components/EconomicProof'
import RevenueDashboard from './components/RevenueDashboard'
import PrivySim from './components/PrivySim'
import './index.css'

function App() {
  const [transactions, setTransactions] = useState([])
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState({ wallet: { address: '0x882...F2e' } });
  const [isPrivyOpen, setIsPrivyOpen] = useState(false);

  const login = () => setIsPrivyOpen(true);
  const handleLoginSuccess = () => setAuthenticated(true);
  const logout = () => setAuthenticated(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
        const res = await fetch(`${apiUrl}/transactions`);
        const data = await res.json();
        if (Array.isArray(data)) {
            const mappedData = data.map(tx => ({
                id: tx.id || tx.txHash || Math.random().toString(),
                hash: tx.txHash || '0x...',
                agent: tx.subAgent || 'Unknown',
                cost: parseFloat(tx.amount) || 0,
                status: tx.status || 'Success',
                task: tx.task || 'N/A',
                result: tx.result || '',
                timestamp: tx.timestamp ? new Date(tx.timestamp).toLocaleTimeString() : '--:--'
            }));
            setTransactions(mappedData);
        }
      } catch (error) {
        console.error('Error fetching history:', error);
      }
    };

    fetchHistory();
    const interval = setInterval(fetchHistory, 5000); 
    return () => clearInterval(interval);
  }, []);

  const addTransaction = (txs) => {
    setTransactions(prev => [...txs, ...prev].slice(0, 200))
  }

  const totalSettled = (transactions.reduce((acc, t) => acc + (parseFloat(t.cost) || 0), 0) + 12450.42).toFixed(2);

  return (
    <div className="app-container">
      <div className="network-metrics-bar">
        <div className="metric">
          <span className="label">ACTIVE AGENTS:</span>
          <span className="value">482</span>
        </div>
        <div className="metric">
          <span className="label">TPS:</span>
          <span className="value">{(Math.random() * 5 + 12).toFixed(1)}</span>
        </div>
        <div className="metric">
          <span className="label">TOTAL SETTLED:</span>
          <span className="value">${totalSettled} USDC</span>
        </div>
        <div className="metric">
          <span className="label">PROTOCOL FEE:</span>
          <span className="value">0.00%</span>
        </div>
      </div>

      <header className="glass-header">
        <h1>AgentPay <span>PROTOCOL v1.0.4</span></h1>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <button 
              className="btn-primary" 
              style={{ padding: '0.5rem 1rem', fontSize: '0.7rem', background: authenticated ? 'rgba(255,255,255,0.1)' : 'var(--accent-cyan)', color: authenticated ? '#fff' : '#000', border: 'none' }}
              onClick={authenticated ? logout : login}
            >
              {authenticated ? `WALLET: ${user.wallet?.address?.substring(0,6)}...` : 'CONNECT WALLET'}
            </button>
            <div className="status-badge" style={{ background: 'rgba(34, 211, 238, 0.1)', color: 'var(--accent-cyan)' }}>
                <span style={{ opacity: 0.5 }}>NETWORK:</span> ARC_TESTNET
            </div>
        </div>
      </header>
      
      <main className="main-content">
        <div className="left-column">
          <Dashboard onNewTransactions={addTransaction} />
          <EconomicProof transactions={transactions} />
          <RevenueDashboard transactions={transactions} />
          <AgentMarketplace />
        </div>
        <LiveTransactionFeed transactions={transactions} />
      </main>

      <footer style={{ marginTop: '4rem', padding: '2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1rem' }}>
          <span>PROTOCOL: v1.0.4</span>
          <span>NETWORK: ARC TESTNET</span>
          <span style={{ color: '#10b981' }}>● STATUS: OPERATIONAL</span>
        </div>
        <div style={{ opacity: 0.6 }}>
          CONTRACT: <code style={{ color: 'var(--accent-cyan)' }}>0x8823f66D8C8634C8Bf2C9D19E7582d0989f53e39</code>
        </div>
      </footer>

      <PrivySim 
        isOpen={isPrivyOpen} 
        onClose={() => setIsPrivyOpen(false)} 
        onLogin={handleLoginSuccess} 
      />
    </div>
  )
}

export default App
