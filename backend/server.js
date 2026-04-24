import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/index.js';
import { supabase } from './db/supabaseClient.js';

dotenv.config();

const app = express();

// CORS: in production scope to the Netlify frontend URL via CORS_ORIGIN env var.
// Falls back to wildcard so local dev works without any extra config.
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({
  origin: corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

app.use('/api', apiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`AgentPay Protocol active on port ${PORT}`);

    // START BACKGROUND ECONOMIC ENGINE
    // Simulate autonomous agents interacting every 10-15 seconds
    setInterval(async () => {
        const agents = ['Validator Alpha', 'Nexus Mesh', 'Relay Zero', 'Protocol Oracle'];
        const tasks = ['State Sync', 'Network Audit', 'Consensus Heartbeat', 'Mesh Routing'];
        const agent = agents[Math.floor(Math.random() * agents.length)];
        const task = tasks[Math.floor(Math.random() * tasks.length)];
        const cost = (Math.random() * 0.0005 + 0.0001).toFixed(6);
        const txHash = `0x${Math.random().toString(16).substring(2, 42)}`;

        try {
            await supabase.from('transactions').insert({
                txHash,
                orchestrator: 'Autonomous Protocol',
                subAgent: agent,
                amount: parseFloat(cost),
                task: task,
                result: 'System-level settlement complete.',
                timestamp: new Date().toISOString()
            });
        } catch (e) {
            // Ignore mock failures
        }
    }, 15000);
});
