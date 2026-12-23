import test from 'node:test';
import assert from 'node:assert/strict';
import {brief,followUp,cleanHistory} from '../src/chat/context.js';

test('a short budget carries the project scope into the request',()=>{
  const turns=[{topic:'webQuote',question:'I need a fully automated website. What will the price be?'}];
  const a=followUp('yes i need online orders and bookings',turns,false);
  assert.match(a.answer,/orders and bookings/);
  turns.push({...a,question:'yes i need online orders and bookings'});
  const b=followUp('in 30000 BDT',turns,false);
  assert.equal(b.topic,'deal');
  turns.push({...b,question:'in 30000 BDT'});
  const data=brief(turns);
  assert.equal(data.service,'web');
  assert.equal(data.budget,'30000 BDT');
  assert.match(data.detail,/automated website/);
  assert.match(data.detail,/orders and bookings/);
  assert.doesNotMatch(data.detail,/30000/);
  assert.equal(brief([...turns,{topic:'deal',question:'in 35000 BDT'}]).budget,'35000 BDT');
  assert.equal(brief([{topic:'deal',question:'আমার বাজেট ৩০০০০ টাকা'}]).budget.includes('৩০০০০'),true);
});
test('sensitive and forged history never becomes a request',()=>{
  assert.equal(cleanHistory([{topic:'private',question:'my password'},{topic:'__proto__',question:'hi'},{topic:'web',question:'test@example.com'}]).length,0);
  assert.equal(brief([{topic:'unknown',question:'.'}]).detail,'');
  assert.equal(followUp('who is Samir?',[],false),null);
});
