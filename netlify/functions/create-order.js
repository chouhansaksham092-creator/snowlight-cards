// GET: is payment set up?  POST {items}: create a Razorpay order. Prices come from the server catalog only.
const R = require('../lib/rzp');
const C = require('../../site/assets/catalog.js');

const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const post = R.handler('POST', async ({items}) => {
  if (!Array.isArray(items) || !items.length || items.length > 10) return R.reply(400, {error:'cart'});
  const notes = {};
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    const it = items[i] || {}, product = C.find(it.p);
    const row = {p:it.p, t:clean(it.t, 30), f:clean(it.f, 30), m:Number(it.m) || 0, c:clean(it.c, 120)};
    if (!product || !row.t || !row.f || (row.m === 3 ? !row.c : !C.MESSAGES[row.m])) return R.reply(400, {error:'item'});
    if (row.m !== 3) delete row.c;
    const text = JSON.stringify(row);
    if (text.length > 256) return R.reply(400, {error:'too_long'});
    notes['item' + i] = text;
    total += product.price * 100;
  }
  const order = await R.razorpay('/orders', {amount:total, currency:'INR', receipt:'sl_' + Date.now(), notes});
  return R.reply(200, {orderId:order.id, amount:order.amount, key:R.env().id, claim:R.hmac('claim:' + order.id, R.env().sign)});
});

exports.handler = async event => event.httpMethod === 'GET'
  ? R.reply(200, {ready:R.ready(), test:R.ready() && R.env().id.startsWith('rzp_test_')})
  : post(event);
