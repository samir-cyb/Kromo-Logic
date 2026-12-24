import test from 'node:test';
import assert from 'node:assert/strict';
import telegramHandler from '../api/telegram.js';
import { inbox, authentic, setup } from '../server/kromix.js';
import { fixedAnswer } from '../src/chat/guide.js';

test('owner-only decisions, meeting conflicts, duplicate requests and custom answers', async () => {
  process.env.TELEGRAM_BOT_TOKEN='123:test';
  process.env.TELEGRAM_OWNER_ID='123456';
  assert.equal(authentic('x'.repeat(64)),false);
  assert.equal(fixedAnswer('Can we meet tomorrow?'),'meeting');
  assert.equal(fixedAnswer('মিটিং করতে চাই'),'meeting');
  assert.equal(fixedAnswer('Can you offer me a discount?'),'deal');
  let data={};
  const out=[];
  const app=inbox({async read(){return {records:structuredClone(data)};},async save(r){data=r;}},
    async(method,body)=>{if(method==='sendMessage'){out.push(body);return {message_id:out.length};}});
  const one='a'.repeat(32),two='b'.repeat(32),three='c'.repeat(32);
  const body={key:one,kind:'meeting',detail:'Discuss a new store',name:'Store',service:'web',budget:'30000 BDT',schedule:'month',contact:'example@example.com',consent:true,time:Math.ceil(Date.now()/1800000)*1800000+3600000};
  assert.equal(await app.submit({...body,consent:false},'ip'),'invalid');
  assert.equal(await app.submit({...body,time:10},'ip'),'time');
  assert.equal(await app.submit(body,'ip'),'ok');
  assert.equal(await app.submit(body,'ip'),'duplicate');
  assert.equal(out.length,1);
  assert.match(out[0].text,/Website & online store/);
  assert.match(out[0].text,/30000 BDT/);
  assert.match(out[0].text,/Within a month/);
  assert.equal(await app.submit({...body,service:'__proto__'},'ip'),'invalid');
  assert.equal(await app.submit({...body,budget:'fake\napproved'},'ip'),'invalid');
  assert.equal(await app.submit({...body,key:two},'ip'),'ok');
  assert.ok(!JSON.stringify(data).includes('example@example.com'));
  assert.equal(await app.status(three),null);
  function decide(index,id,which=0) {
    const cb=out[index].reply_markup.inline_keyboard[0][which].callback_data;
    return app.update({callback_query:{id:'cb',from:{id},message:{message_id:index+1,chat:{id,type:'private'}},data:cb}});
  }
  await decide(0,654321);
  assert.equal((await app.status(one)).state,'pending');
  await decide(0,123456);
  await decide(0,123456,1);
  assert.equal((await app.status(one)).state,'approved');
  await decide(1,123456);
  assert.equal((await app.status(two)).state,'pending');
  await decide(1,123456,1);
  assert.equal((await app.status(two)).state,'declined');
  assert.equal(await app.submit({...body,key:three,kind:'deal'},'ip'),'ok');
  await app.update({message:{from:{id:123456},chat:{id:123456,type:'private'},text:'Could we start next month?',reply_to_message:{message_id:3,from:{id:123,is_bot:true}}}});
  assert.equal((await app.status(three)).answer,'Could we start next month?');
  const broken=inbox({async read(){return {records:structuredClone(data)};},async save(r){data=r;}},async()=>{throw Error('offline');});
  assert.equal(await broken.submit({...body,key:'d'.repeat(32),kind:'question'},'ip'),'unavailable');
});

test('Telegram setup moves only our old webhook to the verified www address', async t => {
  process.env.TELEGRAM_BOT_TOKEN='123:test';
  process.env.VERCEL_ENV='production';
  const origin='https://www.kromologic.com';
  const previous='https://kromo-logic-vercel.vercel.app';
  const target=origin+'/api/telegram';
  let registered='https://example.org/api/telegram';
  let allowChange=false, writes=0;
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const method=url.split('/').pop();
    let result;
    if (method==='getMe') result={username:'Kromo_Logic_bot'};
    else if (method==='getWebhookInfo') result={url:registered};
    else {
      assert.equal(method,'setWebhook');
      writes++;
      const body=JSON.parse(init.body);
      assert.equal(body.url,target);
      assert.ok(authentic(body.secret_token));
      assert.ok(!body.drop_pending_updates);
      assert.deepEqual(body.allowed_updates,['message','callback_query']);
      if (allowChange) registered=body.url;
      result=true;
    }
    return Response.json({ok:true,result});
  });
  const post=(origin,host)=>telegramHandler({method:'POST',headers:{origin,host},query:{setup:'1'}},{
    setHeader(){}, status(code){return {end:()=>code};}, json(body){return body.state;}
  });
  assert.equal(await post(previous,'www.kromologic.com'),403);
  assert.equal(await post(origin,'other.example'),403);
  assert.equal(await setup(),'another_webhook');
  assert.equal(writes,0);
  registered=previous+'/api/telegram';
  assert.equal(await setup(),'webhook_unverified');
  allowChange=true;
  assert.equal(await post(origin,'www.kromologic.com'),'connected');
  assert.equal(registered,target);
});
