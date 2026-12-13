// Verifies a payment with Razorpay before issuing a delivery token.
// Either {orderId, paymentId, signature} from Checkout, or {orderId, claim} to recover a closed tab.
const R = require('../lib/rzp');

exports.handler = R.handler('POST', async ({orderId, paymentId, signature, claim}) => {
  if (!/^order_\w+$/.test(orderId || '')) return R.reply(400, {error:'bad_request'});
  const bySignature = /^pay_\w+$/.test(paymentId || '') && R.same(signature, R.hmac(orderId + '|' + paymentId, R.env().secret));
  const byClaim = !!claim && R.same(claim, R.hmac('claim:' + orderId, R.env().sign));
  if (!bySignature && !byClaim) return R.reply(403, {error:'not_verified'});

  const order = await R.razorpay('/orders/' + orderId);
  const payments = bySignature ? [await R.razorpay('/payments/' + paymentId)]
                               : (await R.razorpay('/orders/' + orderId + '/payments')).items;
  const paid = payments.find(p => R.isPaid(p, order));
  if (!paid) return R.reply(202, {status:'pending'});
  return R.reply(200, {token:R.makeToken(order.id, paid.id, 'all')});
});
