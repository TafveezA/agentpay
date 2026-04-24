import { supabase } from '../db/supabaseClient.js';

export const getAgents = async (req, res) => {
    try {
        const { data, error } = await supabase.from('agents').select('*');
        if (error) throw error;
        res.json(data || []);
    } catch (error) {
        console.error('Error fetching agents:', error);
        res.status(500).json({ error: error.message });
    }
};

export const getTransactions = async (req, res) => {
    try {
        const { data, error } = await supabase.from('transactions').select('*').order('timestamp', { ascending: false }).limit(50);
        if (error) throw error;
        res.json(data || []);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        res.status(500).json({ error: error.message });
    }
};
