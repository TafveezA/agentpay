import { useState } from 'react';
import ProtocolExplorer from './ProtocolExplorer';

const LiveTransactionFeed = ({ transactions }) => {
    const [selectedTx, setSelectedTx] = useState(null);
    const [explorerTx, setExplorerTx] = useState(null);

    return (
        <div className="panel tx-feed glass-panel">
            <div className="feed-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>On-Chain Ledger</h2>
                <div className="pulse-indicator"></div>
            </div>
            <p className="subtitle" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Verifiable USDC settlements on Arc Testnet</p>
            <p className="hint" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', opacity: 0.8 }}>// Select entry to decrypt task parameters</p>
            
            <div className="tx-list" style={{ marginTop: '2rem' }}>
                {transactions.length === 0 ? (
                    <div className="empty-state" style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                        No network activity detected...
                    </div>
                ) : (
                    transactions.map((tx, idx) => (
                        <div 
                            key={`${tx.id}-${idx}`} 
                            className={`tx-item slide-in ${selectedTx === tx.id ? 'active' : ''}`}
                            onClick={() => setSelectedTx(selectedTx === tx.id ? null : tx.id)}
                            style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                        >
                            <div className="tx-left">
                                <span className="agent-name">{tx.agent}</span>
                                <a 
                                    href={`https://testnet.arcscan.app/tx/${tx.hash}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="tx-hash-link"
                                    onClick={(e) => {
                                        // Still allow the internal explorer to open if they click the agent name or row
                                    }}
                                    title="View on ArcScan"
                                    style={{ cursor: 'pointer', textAlign: 'left', textDecoration: 'none' }}
                                >
                                    {tx.hash.substring(0, 14)}... ↗
                                </a>
                                {selectedTx === tx.id && (
                                    <div className="tx-details fade-in">
                                        <p><strong>MISSION:</strong> {tx.task}</p>
                                        <p style={{ color: 'var(--accent-cyan)' }}><strong>PAYLOAD:</strong> {tx.result || 'Successfully processed'}</p>
                                    </div>
                                )}
                            </div>
                            <div className="tx-right" style={{ textAlign: 'right' }}>
                                <span className="amount">{tx.cost.toFixed(4)} USDC</span>
                                <div className="status-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                    <span className="status" style={{ fontSize: '0.6rem', color: '#10b981', textTransform: 'uppercase', fontWeight: 'bold' }}>
                                        Settled (Optimistic)
                                    </span>
                                    <span className="pulse-label" style={{ fontSize: '0.5rem', color: 'var(--text-secondary)', opacity: 0.6 }}>
                                        Pulse Finalization: ~30s
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <ProtocolExplorer 
                isOpen={!!explorerTx} 
                onClose={() => setExplorerTx(null)} 
                tx={explorerTx} 
            />
        </div>
    );
};

export default LiveTransactionFeed;
