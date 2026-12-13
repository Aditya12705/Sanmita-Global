import 'dotenv/config';
import crypto from 'node:crypto';

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') return JSON.parse(req.body);
  return req.body;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(500).json({ error: 'Razorpay is not configured on the server.' });
  }

  let body;
  try {
    body = readBody(req);
  } catch (error) {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }

  const orderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const paymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const signature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

  if (!orderId || !paymentId || !signature) {
    return res.status(400).json({ success: false, error: 'Missing Razorpay payment fields.' });
  }

  if (!/^[a-f0-9]{64}$/i.test(signature)) {
    return res.status(400).json({ success: false, error: 'Payment signature verification failed.' });
  }

  try {
    const expected = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const expectedBuffer = Buffer.from(expected, 'hex');
    const receivedBuffer = Buffer.from(signature, 'hex');
    if (expectedBuffer.length !== receivedBuffer.length || !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)) {
      return res.status(400).json({ success: false, error: 'Payment signature verification failed.' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Razorpay signature verification failed:', error);
    return res.status(500).json({ success: false, error: 'Could not verify the payment.' });
  }
}
