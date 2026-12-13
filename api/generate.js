const jwt = require('jsonwebtoken');

export default function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const { admin_key, name, days } = req.body;

    // --- GANTI PASSWORD INI ---
    const ADMIN_SECRET = "HANIF123"; 
    
    if (admin_key !== ADMIN_SECRET) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const token = jwt.sign(
        { name: name }, 
        "SERVER_SECRET_KEY_LO", // Rahasia server, jangan diubah sembarangan
        { expiresIn: `${days}d` }
    );

    res.status(200).json({ license: token });
}
