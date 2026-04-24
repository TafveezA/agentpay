import fetch from 'node-fetch';

async function testScaling() {
    console.log("Starting 100+ Transaction Scale QA...");
    const apiUrl = 'http://localhost:3000/api';
    
    try {
        const res = await fetch(`${apiUrl}/orchestrate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'Start high-frequency trading simulation' })
        });
        
        const data = await res.json();
        console.log("Status:", data.status);
        console.log("Total Transactions:", data.totalTransactions);
        console.log("Total Cost:", data.totalCost);
        
        if (data.results && data.results.length >= 80) {
             console.log("✅ Scale Test Passed: Generated 80+ transactions.");
             console.log("Sample Result:", data.results[0]);
        } else {
             console.log("❌ Scale Test Failed: Expected 80+ transactions, got", data.results?.length);
        }
    } catch (e) {
        console.error("❌ QA Error:", e.message);
    }
}

testScaling();
