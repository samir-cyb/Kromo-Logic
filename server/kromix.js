import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';

import { services, schedules } from '../src/chat/context.js';

const path = 'kromix/requests-v1.json';
const day = 86400000;
const slot = 1800000;
const digest = value => createHash('sha256').update(value).digest('hex').slice(0,32);
const validId = /^[a-f0-9]{32}$/;
const ownerId = () => process.env.TELEGRAM_OWNER_ID?.trim();
const token = () => process.env.TELEGRAM_BOT_TOKEN?.trim();
const secret = () => createHmac('sha256', token()).update('kromix:webhook:v1').digest('hex');
export const productionOrigin = 'https://www.kromologic.com';
const webhook = productionOrigin + '/api/telegram';
// Only migrate the exact previous production webhook. Never take over another bot integration.
const previousWebhook = 'https://kromo-logic-vercel.vercel.app/api/telegram';
export const ready = () => !!(token() && /^[1-9]\d{4,15}$/.test(ownerId()) && process.env.BLOB_READ_WRITE_TOKEN);
const nowBD = date => new Date(date).toLocaleString('en-GB', { timeZone:'Asia/Dhaka', dateStyle:'medium', timeStyle:'short' }) + ' Dhaka';

async function telegram(method, data) {
  const response = await fetch('https://api.telegram.org/bot' + token() + '/' + method, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data), signal: AbortSignal.timeout(7000),
  });
  const body = await response.json();
  if (!response.ok || !body.ok) throw Error('telegram_' + response.status);
  return body.result;
}

const storage = {
  async read() {
    const result = await get(path, { access:'private', useCache:false });
    if (!result) return { records:{} };
    if (!result.blob.etag || !result.stream) throw Error('invalid store response');
    return { etag:result.blob.etag, records:await new Response(result.stream).json() };
  },
  async save(records, etag) {
    await put(path, JSON.stringify(records), { access:'private', addRandomSuffix:false,
      contentType:'application/json', allowOverwrite:!!etag, ...(etag ? { ifMatch:etag } : {}) });
  },
};

// Every decision and slot check is in the same conditional write.
export function inbox(db = storage, send = telegram) {
  async function change(fn) {
    for (let i=0; i<4; i++) {
      const { records, etag } = await db.read();
      for (const [id, item] of Object.entries(records)) if (item.expires <= Date.now()) delete records[id];
      const result = fn(records);
      if (result) return result;
      try {
        await db.save(records, etag);
        return 'ok';
      } catch (e) {
        if (etag && !(e instanceof BlobPreconditionFailedError)) throw e;
      }
    }
    throw Error('write conflict');
  }

  async function submit(body, ip) {
    const { kind, contact, detail, time, key, service='other', schedule='discuss', budget='', name='' } = body;
    const single = (s,n)=>typeof s==='string' && s.length<=n && !/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(s);
    if (typeof service!=='string' || !Object.hasOwn(services,service) ||
        typeof schedule!=='string' || !Object.hasOwn(schedules,schedule) ||
        !single(budget,60) || !single(name,70)) return 'invalid';
    if (typeof key !== 'string' || !validId.test(key) || body.consent !== true ||
        !['meeting','deal','question'].includes(kind) ||
        typeof detail !== 'string' || !/\p{L}/u.test(detail) || detail.trim().length < 3 || detail.length > 700 ||
        typeof contact !== 'string' || !/^[^\r\n]{3,100}$/.test(contact.trim()) ||
        /[\u0000-\u0008\u202a-\u202e\u2066-\u2069]/.test(contact+detail)) return 'invalid';
    const meeting = kind === 'meeting';
    if (meeting && (!Number.isSafeInteger(time) || time % slot || time < Date.now()+900000 || time > Date.now()+30*day)) return 'time';
    const id = digest(key);
    const sender = createHmac('sha256', token()).update(ip).digest('hex').slice(0,20);
    const saved = await change(records => {
      const items = Object.values(records);
      if (records[id]) return records[id].state === 'sending' ? 'busy' : 'duplicate';
      if (items.length >= 2000 || items.filter(x=>x.sender===sender && x.created>Date.now()-3600000).length >= 5) return 'limit';
      if (meeting && items.some(x=>x.time===time && x.state==='approved')) return 'busy';
      records[id] = { kind, time:meeting ? time : null, sender, created:Date.now(),
        expires:Math.max(Date.now()+7*day, meeting ? time+day : 0), state:'sending' };
    });
    if (saved !== 'ok') return saved;
    const label = meeting ? 'Meeting · 30 min · ' + nowBD(time) : kind==='deal' ? 'Deal request' : 'Customer question';
    const text = ['Kromix · ' + label, 'Service: ' + services[service],
      'Customer budget: ' + (budget.trim() || 'Not specified'), 'Timeline: ' + schedules[schedule],
      ...(name.trim() ? ['Name / business: ' + name.trim()] : []),
      'Customer contact: ' + contact.trim(), 'Project details (customer supplied):',
      detail.trim(), '—', meeting ? 'Confirm reserves this time for a call.' : kind==='deal' ? 'Approve accepts the proposed terms. Reply to counter.' : 'Reply to answer this question.',
      'Use Reply on this message to send a custom answer.'].join('\n');
    const buttons = [{text:'Decline',callback_data:'declined:'+id}];
    if (kind!=='question') buttons.unshift({text:meeting?'Confirm meeting':'Approve deal',callback_data:'approved:'+id});
    let msg;
    try {
      msg = await send('sendMessage', { chat_id:ownerId(),text,link_preview_options:{is_disabled:true},
        reply_markup:{ inline_keyboard:[buttons] } });
    } catch {
      await change(records=>{ delete records[id]; });
      return 'unavailable';
    }
    return change(records=>{
      if (!records[id]) return 'expired';
      records[id].state='pending';
      records[id].message=msg.message_id;
    });
  }

  async function status(key) {
    if (typeof key !== 'string' || !validId.test(key)) return null;
    const {records} = await db.read();
    const item = records[digest(key)];
    if (!item || item.expires <= Date.now()) return null;
    const {state,kind,time,answer,created} = item;
    const stale = ['pending','sending'].includes(state) && ((time && time<=Date.now()) || created+7*day<=Date.now());
    return {state:stale?'expired':state,kind,time,answer};
  }

  async function update(data) {
    const cb = data.callback_query;
    const actor = cb?.from || data.message?.from;
    const message = cb?.message || data.message;
    if (!actor || actor.is_bot || message?.chat?.type!=='private' || actor.id!==message.chat.id) return;
    if (!cb && ['/start','/id'].includes(message.text)) {
      const active = String(actor.id)===ownerId();
      return send('sendMessage',{chat_id:actor.id,text:active?'Kromix owner connected.':'Your Telegram user ID: '+actor.id+'. This does not grant approval access.'});
    }
    if (String(actor.id)!==ownerId()) return;
    const reply = message.reply_to_message;
    const answer = cb ? undefined : message.text?.trim();
    if (!cb && (!reply?.from?.is_bot || String(reply.from.id)!==token().split(':')[0] || !answer)) return;
    const [action,id] = cb ? String(cb.data).split(':') : ['answered',null];
    if (cb && (!validId.test(id) || !['approved','declined'].includes(action))) return;
    const msgId = cb ? message.message_id : reply.message_id;
    const result = await change(records=>{
      const record = cb ? records[id] : Object.values(records).find(x=>x.message===msgId);
      if (!record || record.message!==msgId) return 'Request unavailable. Try again in a moment.';
      if (record.state!=='pending') return 'Already handled.';
      if (record.created + 7*day <= Date.now() || (record.time && record.time<=Date.now())) return 'Request expired.';
      if (action==='approved' && record.kind==='question') return 'Use Reply to answer.';
      if (action==='approved' && record.time && Object.values(records).some(x=>x.time===record.time && x.state==='approved')) return 'Time already booked. Reply with another option.';
      if (answer && answer.length>700) return 'Use 700 characters or fewer.';
      record.state=action;
      if (answer) record.answer=answer;
    });
    const notice = result==='ok' ? 'Saved: '+action+'. Available in the customer chat.' : result;
    if (cb) await send('answerCallbackQuery',{callback_query_id:cb.id,text:notice,show_alert:true});
    else await send('sendMessage',{chat_id:actor.id,text:notice});
    if (result==='ok') await send('editMessageReplyMarkup',{chat_id:actor.id,message_id:msgId,reply_markup:{inline_keyboard:[]}}).catch(()=>{});
  }
  return {submit,status,update};
}
export const queue = inbox();

export function authentic(value) {
  if (!token() || typeof value!=='string' || !/^[0-9a-f]{64}$/.test(value)) return false;
  return timingSafeEqual(Buffer.from(value),Buffer.from(secret()));
}

// The public setup action can only register this exact bot and production URL.
let setupTime = 0;
export async function setup() {
  if (!token()) return 'missing_token';
  if (process.env.VERCEL_ENV!=='production') return 'production_only';
  if (Date.now()-setupTime<60000) return 'connected';
  const bot = await telegram('getMe',{});
  if (bot.username?.toLowerCase()!=='kromo_logic_bot') return 'wrong_bot';
  const current = await telegram('getWebhookInfo',{});
  if (current.url && current.url!==webhook && current.url!==previousWebhook) return 'another_webhook';
  await telegram('setWebhook',{url:webhook, secret_token:secret(), allowed_updates:['message','callback_query']});
  const registered = await telegram('getWebhookInfo',{});
  if (registered.url!==webhook) return 'webhook_unverified';
  setupTime=Date.now();
  return 'connected';
}
