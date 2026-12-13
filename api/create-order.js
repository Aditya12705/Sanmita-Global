import 'dotenv/config';
import Razorpay from 'razorpay';

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') return JSON.parse(req.body);
  return req.body;
}

function makeReceipt(value) {
  const raw = typeof value === 'string' && value.trim() ? value.trim() : `rcpt_${Date.now()}`;
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || `rcpt_${Date.now()}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return res.status(500).json({ error: 'Razorpay is not configured on the server.' });
  }

  let body;
  try {
    body = readBody(req);
  } catch (error) {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }

  const amount = Number(body.amount);
  if (!Number.isSafeInteger(amount) || amount < 100) {
    return res.status(400).json({ error: 'Amount must be a whole number of paise and at least 100.' });
  }

  const currency = String(body.currency || 'INR').toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) {
    return res.status(400).json({ error: 'Currency must be a three-letter code.' });
  }

  const receipt = makeReceipt(body.receipt);

  try {
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt,
      notes: { source: 'sanmita-web-checkout' },
    });

    return res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: keyId,
    });
  } catch (error) {
    const status = Number(error?.statusCode || error?.status);
    if (status === 401 || status === 403) {
      console.error('Razorpay authentication failed:', error?.error?.description || error?.message || error);
      return res.status(401).json({ error: 'Razorpay authentication failed. Check server credentials.' });
    }
    console.error('Razorpay order creation failed:', error);
    return res.status(500).json({ error: 'Could not create Razorpay order.' });
  }
}
