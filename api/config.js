// api/config.js - API keys server side se
export default function handler(req, res) {
  // Simple auth check (optional - add JWT for production)
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    finnhub: process.env.FINNHUB_KEY || '',
    twelve: process.env.TWELVE_KEY || '',
    // Deriv & Binance dono public hain, keys ki zaroorat nahi
  });
}