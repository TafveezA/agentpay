import { useState, useEffect } from 'react';

const MOCK_AGENTS = [
    { name: 'Data Fetcher', capability: 'Scrape & Parse URL', price: 0.001 },
    { name: 'Translator', capability: 'Translate 500 words', price: 0.005 },
    { name: 'Sentiment Analyzer', capability: 'Classify text polarity', price: 0.002 },
    { name: 'OCR', capability: 'Extract text from image', price: 0.008 },
    { name: 'Summarizer', capability: 'Summarize 2000 words', price: 0.010 },
    { name: 'Signal Agent', capability: 'Alpha Trading Signals', price: 0.003 },
    { name: 'Trading Bot', capability: 'Autonomous Execution', price: 0.000 }
];

const AgentMarketplace = () => {
    return (
        <div className="panel marketplace glass-panel fade-in">
            <h2>Authorized Agents</h2>
            <p className="subtitle" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Active nodes in the AgentPay ecosystem. Real-time availability verified.</p>
            <div className="agent-grid">
                {MOCK_AGENTS.map(agent => (
                    <div key={agent.name} className="agent-card">
                        <div className="agent-info">
                            <h4>{agent.name}</h4>
                            <span className="capability">{agent.capability}</span>
                        </div>
                        <div className="agent-price">
                            <span className="price-tag">${agent.price.toFixed(4)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AgentMarketplace;
