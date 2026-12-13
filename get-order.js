// Returns the purchased cards for a valid token, after re-checking the payment (refunds remove access).
const R = require('../lib/rzp');

exports.handler = R.handler('POST', async ({token}) => {
  const t = R.readToken(token);
  if (!t) return R.reply(403, {error:'bad_link'});
  const [order, payment] = await Promise.all([R.razorpay('/orders/' + t.order), R.razorpay('/payments/' + t.payment)]);
  if (!R.isPaid(payment, order)) return R.reply(403, {error:'not_paid'});
  const items = [];
  for (let i = 0; order.notes['item' + i]; i++)
    if (t.scope === 'all' || t.scope === String(i))
      items.push({...JSON.parse(order.notes['item' + i]), view:R.makeToken(t.order, t.payment, String(i))});
  return R.reply(200, {orderId:order.id, paymentId:payment.id, amount:order.amount, items});
});
