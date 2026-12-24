import { authentic, productionOrigin, queue, ready, setup } from '../server/kromix.js';

export default async function telegram(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Robots-Tag','noindex');
  if (req.method==='GET') {
    res.setHeader('Content-Type','text/html; charset=utf-8');
    res.setHeader('Content-Security-Policy',"default-src 'none'; form-action 'self'; frame-ancestors 'none'");
    return res.end('<title>Kromix</title><h2>Kromix · Kromo Logic</h2><form method="post" action="/api/telegram?setup=1"><button>Connect @Kromo_Logic_bot to Kromo Logic</button></form>');
  }
  if (req.method!=='POST') return res.status(405).end();
  try {
    if (req.query?.setup==='1') {
      if (req.headers.origin!==productionOrigin || req.headers.host!==new URL(productionOrigin).host) return res.status(403).end();
      const state=await setup();
      return res.json({state,ready:state==='connected' && ready(),next:ready()?'Send /start to verify owner access':'Send /start to @Kromo_Logic_bot. Set TELEGRAM_OWNER_ID in Production and redeploy.'});
    }
    if (!authentic(req.headers['x-telegram-bot-api-secret-token'])) return res.status(403).end();
    await queue.update(req.body);
    return res.json({ok:true});
  } catch {
    console.warn('kromix.telegram failed');
    return res.status(503).json({error:'Unable to reach Telegram or private storage.'});
  }
}
