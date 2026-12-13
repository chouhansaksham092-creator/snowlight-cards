const crypto = require('crypto');
const env = () => ({id:process.env.RAZORPAY_KEY_ID, secret:process.env.RAZORPAY_KEY_SECRET, sign:process.env.DELIVERY_SECRET});
const ready = () => { const e = env(); return !!(e.id && e.secret && e.sign && e.sign.length >= 24); };
const hmac = (text, key) => crypto.createHmac('sha256', key).update(text).digest('hex');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const reply = (statusCode, data) => ({statusCode, headers:{'content-type':'application/json','cache-control':'no-store'}, body:JSON.stringify(data)});

async function razorpay(path, body) {
  const e = env();
  const res = await fetch('https://api.razorpay.com/v1' + path, {
    method: body ? 'POST' : 'GET',
    headers: {authorization:'Basic ' + Buffer.from(e.id + ':' + e.secret).toString('base64'), 'content-type':'application/json'},
    body: body && JSON.stringify(body)
  });
  if (!res.ok) { console.error('Razorpay', path, res.status, await res.text()); throw new Error('gateway'); }
  return res.json();
}

// signed tokens: orderId|paymentId|scope
function makeToken(order, payment, scope) {
  const data = Buffer.from([order, payment, scope].join('|')).toString('base64url');
  return data + '.' + hmac('token:' + data, env().sign);
}
function readToken(token) {
  const [data, sig] = String(token || '').split('.');
  if (!data || !sig || !same(sig, hmac('token:' + data, env().sign))) return null;
  const [order, payment, scope] = Buffer.from(data, 'base64url').toString().split('|');
  return {order, payment, scope};
}
// paid = captured, for this order, full amount, not refunded
const isPaid = (p, order) => p.order_id === order.id && p.status === 'captured' && p.amount === order.amount && !p.amount_refunded;

function handler(method, fn) {
  return async event => {
    if (event.httpMethod !== method) return reply(405, {error:'method'});
    if (!ready()) return reply(503, {error:'not_configured'});
    let input;
    try { input = JSON.parse(event.body || '{}'); } catch { return reply(400, {error:'bad_request'}); }
    try { return await fn(input || {}); }
    catch (err) { console.error(err); return reply(502, {error:'gateway'}); }
  };
}
module.exports = {env, ready, hmac, same, reply, razorpay, makeToken, readToken, isPaid, handler};
