import { useState } from 'react';

const Dashboard = ({ onNewTransactions }) => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleRun = async (overridePrompt) => {
        const activePrompt = overridePrompt || prompt;
        if (!activePrompt) return;
        setLoading(true);
        setResult(null);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
            const res = await fetch(`${apiUrl}/orchestrate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: activePrompt })
            });
            const data = await res.json();
            setResult(data);
            
            // Map results to transactions for the feed
            const txs = (data.results || []).map(r => ({
                id: r.txHash || Math.random().toString(),
                hash: r.txHash || '0x...',
                agent: r.agent,
                cost: parseFloat(r.cost) || 0,
                status: r.status,
                timestamp: new Date().toLocaleTimeString()
            }));
            onNewTransactions(txs);
            
        } catch (error) {
            console.error(error);
            setResult({ error: 'Orchestration failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="panel dashboard glass-panel">
            <h2>Command Center</h2>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Deploy autonomous agents across the Arc Network. All settlements are instantaneous and verifiable.</p>
            
            <div className="input-group">
                <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter mission parameters..."
                />
                <button 
                    className={`btn-primary ${loading ? 'loading' : ''}`}
                    onClick={() => handleRun()}
                    disabled={loading}
                >
                    {loading ? 'Processing Sequence...' : 'Initialize Mission'}
                </button>
                <button 
                    className="btn-primary" 
                    style={{ marginTop: '1rem', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', border: 'none' }}
                    onClick={() => { 
                        const p = 'Start high-frequency trading simulation';
                        setPrompt(p); 
                        handleRun(p); 
                    }}
                    disabled={loading}
                >
                    Run Economic Simulation (100+ TX)
                </button>
            </div>

            {result && result.status === 'success' && (
                <div className="result-card fade-in">
                    <h3 className="result-header">MISSION SUMMARY</h3>
                    <div className="stats">
                        <div className="stat">
                            <span className="label">Agents Queried</span>
                            <span className="val">{result.results.length}</span>
                        </div>
                        <div className="stat highlight">
                            <span className="label">Value Settled</span>
                            <span className="val">{result.totalCost.toFixed(4)} USDC</span>
                        </div>
                    </div>

                    <div className="mission-flow">
                        <h4 style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase' }}>Autonomous Routing Path</h4>
                        {result.results.map((r, i) => (
                            <div key={i} className="flow-step">
                                <span className="node">{r.agentId || r.agent}</span>
                                <span className="arrow">→</span>
                                <span className={`decision-log ${r.status === 'success' ? 'accepted' : 'rejected'}`}>
                                    {r.status === 'success' ? `ACCEPTED ($${r.bidPrice})` : `REJECTED: ${r.reason}`}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
