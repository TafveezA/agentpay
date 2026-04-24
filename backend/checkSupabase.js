import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTables() {
    const { data: agents, error: agentsError } = await supabase.from('agents').select('*').limit(1);
    console.log('Agents table check:', agentsError ? agentsError.message : 'OK');
    
    const { data: txs, error: txsError } = await supabase.from('transactions').select('*').limit(1);
    console.log('Transactions table check:', txsError ? txsError.message : 'OK');
}

checkTables();
