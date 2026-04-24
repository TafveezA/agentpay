import React from 'react';

const RevenueDashboard = ({ transactions }) => {
    // Calculate earnings per agent type
    const earningsMap = transactions.reduce((acc, tx) => {
        if (tx.status === 'Success' || tx.status === 'success') {
            acc[tx.agent] = (acc[tx.agent] || 0) + parseFloat(tx.cost);
        }
        return acc;
    }, {});

    const totalValue = Object.values(earningsMap).reduce((a, b) => a + b, 0);
    const platformFee = (totalValue * 0.01);
    const netProfit = totalValue - platformFee;

    return (
        <div className="panel revenue-dashboard glass-panel fade-in">
            <div className="rev-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ margin: 0 }}>Economic Breakdown</h2>
                <div className="margin-badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>
                    MARGIN: 97.4%
                </div>
            </div>
            
            <div className="rev-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                <div className="rev-stat">
                    <div className="label" style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>GROSS VOL</div>
                    <div className="val" style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>${totalValue.toFixed(4)}</div>
                </div>
                <div className="rev-stat">
                    <div className="label" style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>FEE (1%)</div>
                    <div className="val" style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#f87171' }}>-${platformFee.toFixed(4)}</div>
                </div>
                <div className="rev-stat">
                    <div className="label" style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>NET PROFIT</div>
                    <div className="val" style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#10b981' }}>${netProfit.toFixed(4)}</div>
                </div>
            </div>

            <div className="revenue-grid">
                {Object.entries(earningsMap).length === 0 ? (
                    <div className="empty-state" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textAlign: 'center', padding: '2rem' }}>Awaiting autonomous settlements...</div>
                ) : (
                    Object.entries(earningsMap).map(([agent, earnings]) => (
                        <div key={agent} className="revenue-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <span className="name" style={{ fontSize: '0.8rem' }}>{agent}</span>
                            <div style={{ textAlign: 'right' }}>
                                <div className="earnings" style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>${earnings.toFixed(4)} USDC</div>
                                <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>{((earnings/totalValue)*100).toFixed(0)}% SHARE</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default RevenueDashboard;
