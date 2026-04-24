import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const EconomicProof = ({ transactions }) => {
    // Generate graph data from transactions
    // We reverse it to show time moving from left to right
    const graphData = (transactions || []).slice().reverse().map((tx, idx) => ({
        index: idx,
        cost: parseFloat(tx.cost) || 0
    }));

    const avgCost = transactions && transactions.length > 0 
        ? (transactions.reduce((acc, tx) => acc + (parseFloat(tx.cost) || 0), 0) / transactions.length).toFixed(4)
        : '0.0000';

    return (
        <div className="panel economic-proof glass-panel fade-in">
            <div className="proof-header">
                <h2>Economic Proof</h2>
                <div className="sustainability-badge">
                    SUSTAINABILITY: 98.2%
                </div>
            </div>

            <div className="chart-container" style={{ height: '180px', width: '100%', marginTop: '1rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={graphData.length > 0 ? graphData : [{index: 0, cost: 0}]}>
                        <defs>
                            <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Tooltip 
                            contentStyle={{ backgroundColor: 'rgba(2, 6, 23, 0.9)', border: '1px solid #22d3ee', borderRadius: '8px', fontSize: '0.75rem' }}
                            itemStyle={{ color: '#22d3ee' }}
                            labelStyle={{ display: 'none' }}
                        />
                        <Area type="monotone" dataKey="cost" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorCost)" animationDuration={1000} />
                    </AreaChart>
                </ResponsiveContainer>
                <p className="chart-label">Avg Cost per Action: ${avgCost} USDC</p>
            </div>

            <div className="comparison-grid" style={{ marginTop: '1.5rem' }}>
                <div className="comp-card fail">
                    <div className="card-tag">LEGACY</div>
                    <h4>Ethereum / L2</h4>
                    <div className="status-x">$0.15 - $0.80 / tx</div>
                    <p style={{ fontSize: '0.65rem', color: '#ef4444' }}>Economic Margin: -1400%</p>
                    <div className="fail-bar"></div>
                </div>
                <div className="comp-card success">
                    <div className="card-tag">ARC</div>
                    <h4>USDC Nanopayments</h4>
                    <div className="status-check">$0.003 - $0.008 / tx</div>
                    <p style={{ fontSize: '0.65rem', color: '#10b981' }}>Economic Margin: +97.4%</p>
                </div>
            </div>
            <div className="protocol-note" style={{ marginTop: '1.5rem', padding: '0.8rem', background: 'rgba(34, 211, 238, 0.05)', borderRadius: '8px', borderLeft: '3px solid var(--accent-cyan)' }}>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                    <strong style={{ color: 'var(--accent-cyan)' }}>PROTOCOL NOTE:</strong> To maintain sub-cent fees ($0.0001) at high-frequency (100+ tx), AgentPay uses **Optimistic Pulse Finalization**. Transactions are settled instantly off-chain and batched to the Arc L1 in verifiable pulses.
                </p>
            </div>
        </div>
    );
};

export default EconomicProof;
