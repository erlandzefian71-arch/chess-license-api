const jwt = require('jsonwebtoken');

export default function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') return res.status(200).end();
    
    const { license } = req.body;
    if (!license) return res.status(400).json({ valid: false });

    try {
        const decoded = jwt.verify(license, "HANIF123");
        res.status(200).json({ valid: true, name: decoded.name, exp: decoded.exp });
    } catch (e) {
        res.status(401).json({ valid: false, reason: e.message });
    }
}
