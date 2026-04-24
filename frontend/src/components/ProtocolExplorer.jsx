import React, { useState, useEffect } from 'react';

const ProtocolExplorer = ({ isOpen, onClose, tx }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (isOpen) {
            setProgress(0);
            const interval = setInterval(() => {
                setProgress(prev => (prev < 100 ? prev + 2 : 100));
            }, 300);
            return () => clearInterval(interval);
        }
    }, [isOpen]);

    if (!isOpen || !tx) return null;

    return (
        <div className="privy-overlay fade-in">
            <div className="privy-modal explorer-modal glass-panel slide-up">
                <button className="close-btn" onClick={onClose}>×</button>
                
                <div className="explorer-header">
                    <img src="https://testnet.arcscan.app/images/arc-logo.svg" alt="Arc" style={{ height: '18px', marginBottom: '1rem', filter: 'brightness(0) invert(1)' }} />
                    <div className="status-badge pulse" style={{ float: 'right' }}>
                        {progress < 100 ? 'FINALIZING...' : 'SETTLED'}
                    </div>
                    <h3>Transaction Receipt</h3>
                    <code className="tx-hash-full">{tx.hash}</code>
                </div>

                <div className="explorer-content">
                    <div className="detail-row">
                        <span className="label">AGENT IDENTITY</span>
                        <span className="val">{tx.agent}</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">MISSION TYPE</span>
                        <span className="val">{tx.task}</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">SETTLEMENT VALUE</span>
                        <span className="val highlight">{tx.cost.toFixed(4)} USDC</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">NETWORK FEE</span>
                        <span className="val">$0.0001 (Optimized)</span>
                    </div>

                    <div className="finalization-progress">
                        <div className="progress-labels">
                            <span>L2 Settlement</span>
                            <span>{progress}% Batched to Arc L1</span>
                        </div>
                        <div className="progress-bar-bg">
                            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>

                    <div className="proof-section">
                        <span className="label">X402 CRYPTOGRAPHIC PROOF</span>
                        <pre className="proof-box">
                            {`{
  "sig": "0x7d8...42a",
  "nonce": "${Math.floor(Math.random() * 100000)}",
  "batch_id": "AP-8823",
  "status": "OPTIMISTIC_CLAIM"
}`}
                        </pre>
                    </div>
                </div>

                <div className="explorer-footer">
                    <p>This transaction is cryptographically secured by the AgentPay Optimistic Layer. Finalization on Arc L1 occurs in periodic pulses.</p>
                </div>
            </div>

            <style>{`
                .explorer-modal {
                    width: 500px !important;
                    text-align: left !important;
                    padding: 2rem !important;
                }
                .explorer-header h3 { margin: 0.5rem 0; font-family: 'Outfit', sans-serif; }
                .tx-hash-full { font-size: 0.6rem; color: var(--accent-cyan); opacity: 0.7; word-break: break-all; }
                .status-badge {
                    display: inline-block;
                    padding: 0.2rem 0.6rem;
                    border-radius: 4px;
                    font-size: 0.6rem;
                    font-weight: bold;
                    background: rgba(34, 211, 238, 0.1);
                    color: var(--accent-cyan);
                }
                .explorer-content { margin-top: 2rem; }
                .detail-row {
                    display: flex;
                    justify-content: space-between;
                    padding: 0.75rem 0;
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                }
                .label { font-size: 0.6rem; color: var(--text-secondary); letter-spacing: 1px; }
                .val { font-size: 0.8rem; font-weight: 500; }
                .val.highlight { color: #10b981; }
                .finalization-progress { margin-top: 2rem; }
                .progress-labels { display: flex; justify-content: space-between; font-size: 0.6rem; margin-bottom: 0.5rem; }
                .progress-bar-bg { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
                .progress-bar-fill { height: 100%; background: var(--accent-cyan); box-shadow: 0 0 10px var(--accent-cyan); transition: width 0.3s ease; }
                .proof-section { margin-top: 2rem; }
                .proof-box {
                    background: rgba(0,0,0,0.3);
                    padding: 1rem;
                    border-radius: 8px;
                    font-size: 0.6rem;
                    color: var(--accent-cyan);
                    margin-top: 0.5rem;
                    font-family: 'JetBrains Mono', monospace;
                }
                .explorer-footer { margin-top: 2rem; font-size: 0.6rem; color: var(--text-secondary); line-height: 1.4; opacity: 0.7; }
            `}</style>
        </div>
    );
};

export default ProtocolExplorer;
