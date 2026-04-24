import { GoogleGenerativeAI } from '@google/generative-ai';
import { openPaymentSession, generatePaymentClaim } from '../services/paymentService.js';
import { subAgents, getAgentQuote } from '../agents/subAgents.js';
import { supabase } from '../db/supabaseClient.js';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'mock_key');

export const handlePrompt = async (req, res) => {
    const { prompt } = req.body;
    console.log('Received prompt:', prompt);
    
    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    try {
        let plan = [];
        
        // Mock task decomposition logic
        if (prompt.toLowerCase().includes('electric vehicle')) {
            plan = [
                { type: 'DataFetcher', description: 'Scrape EV company data' },
                { type: 'Summarizer', description: 'Summarize EV data' },
                { type: 'Translator', description: 'Translate to Spanish/French' },
                { type: 'SentimentAnalyzer', description: 'Analyze market sentiment' }
            ];
        } else if (prompt.toLowerCase().includes('trading') || prompt.toLowerCase().includes('signal')) {
            console.log('Scale trigger matched! Generating 100 transactions.');
            plan = Array(100).fill(null).map((_, i) => ({
                type: 'SignalAgent',
                description: `Alpha Signal #${i + 1}: Buy BTC`,
                cost: 0.003
            }));
        } else {
            console.log('Fallback plan selected (2 tasks).');
            plan = [
                { type: 'DataFetcher', description: 'Fetch basic info' },
                { type: 'Summarizer', description: 'Summarize info' }
            ];
        }
        console.log('Plan length:', plan.length);

        const results = [];
        let totalCost = 0;

        for (const task of plan) {
            // 5. DIFFERENTIATION: Multi-agent Bidding
            const quote = await getAgentQuote(task.type);
            const cost = parseFloat(quote.price);
            
            // Execute the agent (simulated payment claim)
            const mockClaim = { amount: cost, recipient: quote.agentId };
            const result = await subAgents[task.type](task, mockClaim);
            
            results.push({
                ...result,
                bidPrice: quote.price,
                latency: quote.latency,
                agentId: quote.agentId
            });

            // Persist to Supabase
            if (result.status === 'success') {
                try {
                    await supabase.from('transactions').insert({
                        txHash: result.txHash || `0x${Math.random().toString(16).substring(2, 42)}`,
                        orchestrator: 'Command Center',
                        subAgent: quote.agentId,
                        amount: parseFloat(cost),
                        task: task.description,
                        result: result.data || 'Success',
                        status: 'success',
                        timestamp: new Date().toISOString()
                    });
                } catch (dbError) {
                    console.error('Failed to log transaction to DB:', dbError);
                }
            }
            
            if (result.status === 'success') {
                totalCost += parseFloat(cost);
            }
        }

        res.json({
            status: 'success',
            totalCost,
            totalTransactions: results.filter(r => r.status === 'success').length,
            results
        });
    } catch (error) {
        console.error('Orchestration error:', error);
        res.status(500).json({ error: 'Failed to orchestrate mission' });
    }
};
