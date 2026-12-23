import { queue, ready, setup } from '../server/kromix.js';

export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method!=='POST') return res.status(405).end();
  if (req.headers.origin && req.headers.origin!=='https://'+req.headers.host &&
      req.headers.origin!=='http://'+req.headers.host) return res.status(403).end();
  if (req.headers['content-type']?.split(';')[0]!=='application/json' ||
      Number(req.headers['content-length'])>9000) return res.status(400).end();
  try {
    const body=req.body;
    if (!ready()) return res.status(503).json({error:'unavailable'});
    if (body?.op==='status') {
      const item=await queue.status(body.key);
      return item ? res.json(item) : res.status(404).json({error:'expired'});
    }
    if (body?.op!=='submit') return res.status(400).end();
    if (await setup()!=='connected') return res.status(503).json({error:'unavailable'});
    const result=await queue.submit(body,req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown');
    if (result==='ok' || result==='duplicate') return res.json({ok:true});
    return res.status(result==='limit'?429:400).json({error:result});
  } catch {
    console.warn('kromix.request failed');
    return res.status(503).json({error:'unavailable'});
  }
}
