import { settleOnArc } from '../services/paymentService.js';
import { supabase } from '../db/supabaseClient.js';

const executeSubTask = async (agentName, taskParams, paymentClaim, cost) => {
    // 3. TRUE AGENT AUTONOMY: Decision Logic
    // Agents reject tasks if profit margin is simulated as too low (randomly 10% rejection rate)
    const isProfitable = Math.random() > 0.1;
    
    if (!isProfitable) {
        return {
            agent: agentName,
            status: 'rejected',
            reason: 'Insufficient margin for requested compute',
            cost: 0
        };
    }

    const txHash = await settleOnArc(paymentClaim, 'mock_wallet_address');
    
    try {
        await supabase.from('transactions').insert({
            txHash,
            orchestrator: 'Gemini 3 Flash',
            subAgent: agentName,
            amount: cost,
            task: taskParams.description || 'Sub-task execution',
            result: `Successfully processed ${taskParams.description}`,
            timestamp: new Date().toISOString(),
            status: 'success'
        });
    } catch (e) {
        // Ignore mock failures
    }

    return {
        agent: agentName,
        status: 'success',
        result: `Completed: ${taskParams.description}`,
        txHash,
        cost
    };
};

export const subAgents = {
    DataFetcher: async (params, claim) => executeSubTask('Data Fetcher', params, claim, (0.001 * (1 + Math.random() * 0.2)).toFixed(4)),
    Translator: async (params, claim) => executeSubTask('Translator', params, claim, (0.005 * (1 + Math.random() * 0.2)).toFixed(4)),
    SentimentAnalyzer: async (params, claim) => executeSubTask('Sentiment Analyzer', params, claim, (0.002 * (1 + Math.random() * 0.2)).toFixed(4)),
    OCR: async (params, claim) => executeSubTask('OCR', params, claim, (0.008 * (1 + Math.random() * 0.2)).toFixed(4)),
    Summarizer: async (params, claim) => executeSubTask('Summarizer', params, claim, (0.010 * (1 + Math.random() * 0.2)).toFixed(4)),
    SignalAgent: async (params, claim) => executeSubTask('Signal Agent', params, claim, 0.003),
    TradingBot: async (params, claim) => executeSubTask('Trading Bot', params, claim, 0.000)
};

// 5. DIFFERENTIATION: Bidding System
export const getAgentQuote = async (agentType) => {
    const basePrice = {
        DataFetcher: 0.001,
        Translator: 0.005,
        SentimentAnalyzer: 0.002,
        OCR: 0.008,
        Summarizer: 0.010
    }[agentType] || 0.005;

    // Simulate multiple agents bidding
    const bids = [1, 2, 3].map(id => ({
        agentId: `${agentType}-${id}`,
        price: (basePrice * (0.9 + Math.random() * 0.3)).toFixed(4),
        latency: Math.floor(Math.random() * 100) + 'ms'
    }));

    // Pick the best bid (lowest price)
    return bids.sort((a, b) => a.price - b.price)[0];
};
