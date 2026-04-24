import React, { useState } from 'react';

const PrivySim = ({ isOpen, onClose, onLogin }) => {
    const [step, setStep] = useState('choice'); // choice, loading

    const handleChoice = () => {
        setStep('loading');
        setTimeout(() => {
            onLogin();
            onClose();
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <div className="privy-overlay fade-in">
            <div className="privy-modal slide-up glass-panel">
                <button className="close-btn" onClick={onClose}>×</button>
                
                {step === 'choice' ? (
                    <>
                        <div className="privy-header">
                            <img src="https://mintlify.s3-us-west-1.amazonaws.com/privy/logo/light.png" alt="Privy" style={{ height: '24px' }} />
                            <h3>Log in or Sign up</h3>
                        </div>
                        <div className="privy-options">
                            <button className="privy-opt" onClick={handleChoice}>
                                <span className="icon">📧</span> Continue with Email
                            </button>
                            <button className="privy-opt" onClick={handleChoice}>
                                <span className="icon">G</span> Continue with Google
                            </button>
                            <button className="privy-opt" onClick={handleChoice}>
                                <span className="icon">𝕏</span> Continue with Twitter
                            </button>
                            <div className="divider"><span>OR</span></div>
                            <button className="privy-opt wallet" onClick={handleChoice}>
                                <span className="icon">🦊</span> Connect Wallet
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="privy-loading">
                        <div className="spinner"></div>
                        <h3>Creating Embedded Wallet</h3>
                        <p>Securing your keys on Arc...</p>
                    </div>
                )}
            </div>

            <style>{`
                .privy-overlay {
                    position: fixed;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: rgba(0, 0, 0, 0.8);
                    backdrop-filter: blur(8px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                }
                .privy-modal {
                    width: 380px;
                    padding: 2.5rem;
                    position: relative;
                    text-align: center;
                    border: 1px solid rgba(255,255,255,0.1);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                }
                .close-btn {
                    position: absolute;
                    top: 1rem; right: 1rem;
                    background: none; border: none;
                    color: var(--text-secondary);
                    font-size: 1.5rem; cursor: pointer;
                }
                .privy-header h3 {
                    margin: 1.5rem 0;
                    font-family: 'Outfit', sans-serif;
                    font-weight: 600;
                }
                .privy-options {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                .privy-opt {
                    width: 100%;
                    padding: 0.75rem;
                    border-radius: 8px;
                    border: 1px solid rgba(255,255,255,0.1);
                    background: rgba(255,255,255,0.05);
                    color: #fff;
                    font-family: 'Inter', sans-serif;
                    font-weight: 500;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    transition: all 0.2s ease;
                }
                .privy-opt:hover {
                    background: rgba(255,255,255,0.1);
                    border-color: var(--accent-cyan);
                }
                .divider {
                    margin: 1rem 0;
                    position: relative;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                }
                .divider span {
                    position: absolute;
                    top: 50%; left: 50%;
                    transform: translate(-50%, -50%);
                    background: #020617;
                    padding: 0 0.5rem;
                    font-size: 0.7rem;
                    color: var(--text-secondary);
                }
                .privy-opt.wallet {
                    background: var(--accent-cyan);
                    color: #000;
                    justify-content: center;
                }
                .privy-loading {
                    padding: 2rem 0;
                }
                .spinner {
                    width: 40px; height: 40px;
                    border: 3px solid rgba(34, 211, 238, 0.2);
                    border-top-color: var(--accent-cyan);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 1.5rem;
                }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default PrivySim;
