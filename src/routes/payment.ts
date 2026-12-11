import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { createRateLimiter } from '../middleware/auth';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Razorpay = require('razorpay');

const router = Router();
const paymentLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 30 });

function getRazorpayCredentials() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    dotenv.config();
  }
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    const error: any = new Error('Razorpay API keys (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are missing');
    error.statusCode = 401;
    throw error;
  }

  return { key_id, key_secret };
}

export function verifyRazorpaySignature(orderId: string, paymentId: string, signature: string): boolean {
  if (!orderId || !paymentId || !signature) return false;
  const { key_secret } = getRazorpayCredentials();
  const expectedSignature = crypto
    .createHmac('sha256', key_secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  return (
    expectedSignature.length === signature.length &&
    crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature))
  );
}

function getRazorpayInstance() {
  const { key_id, key_secret } = getRazorpayCredentials();

  return new Razorpay({
    key_id,
    key_secret,
  });
}

/**
 * STEP 1: CREATE ORDER
 * Endpoint: POST /api/create-order (or /api/payment/create-order)
 * Request: { amount (paise), currency, receipt }
 * Return: { order_id, amount, currency }
 * Minimum amount: 100 paise
 */
router.post('/create-order', paymentLimiter, async (req: Request, res: Response) => {
  try {
    const { amount, currency = 'INR', receipt, notes } = req.body;

    if (amount === undefined || amount === null || amount === '') {
      return res.status(400).json({
        error: 'Amount is required in paise (minimum 100 paise = ₹1.00)',
      });
    }

    const numericAmount = Math.round(Number(amount));

    if (isNaN(numericAmount) || numericAmount < 100) {
      return res.status(400).json({
        error: 'Invalid amount. Minimum order amount is 100 paise (₹1.00)',
      });
    }

    const razorpay = getRazorpayInstance();

    const orderOptions = {
      amount: numericAmount,
      currency: (currency || 'INR').toUpperCase(),
      receipt: receipt ? String(receipt).slice(0, 40) : `rcpt_${Date.now()}`,
      notes: notes || {},
    };

    const order = await razorpay.orders.create(orderOptions);

    const { key_id } = getRazorpayCredentials();

    return res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: key_id,
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);

    const isAuthFailure =
      error?.statusCode === 401 ||
      (error?.error?.code === 'BAD_REQUEST_ERROR' &&
        (error?.error?.description?.toLowerCase().includes('auth') ||
          error?.message?.toLowerCase().includes('auth')));

    if (isAuthFailure) {
      return res.status(401).json({
        error: 'Razorpay authentication failed: The configured API key or secret in .env is invalid or expired. Please verify your Razorpay credentials or select Cash on Delivery.',
        description: error?.error?.description || 'Authentication failed',
      });
    }

    return res.status(500).json({
      error: 'Failed to create Razorpay order',
      message: error?.message || 'Internal server error',
    });
  }
});

/**
 * STEP 3: VERIFY PAYMENT SIGNATURE
 * Endpoint: POST /api/verify-payment (or /api/payment/verify-payment)
 * Algorithm: HMAC-SHA256(order_id + "|" + payment_id, KEY_SECRET)
 * Compare generated signature with razorpay_signature
 * Return success only if signatures match
 */
router.post('/verify-payment', paymentLimiter, async (req: Request, res: Response) => {
  try {
    const {
      razorpay_order_id,
      order_id = razorpay_order_id,
      razorpay_payment_id,
      payment_id = razorpay_payment_id,
      razorpay_signature,
      signature = razorpay_signature,
    } = req.body;

    // Missing fields: return 400
    if (!order_id || !payment_id || !signature) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: order_id, payment_id, and signature are all required',
      });
    }

    const { key_secret } = getRazorpayCredentials();

    const expectedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(`${order_id}|${payment_id}`)
      .digest('hex');

    const isValid =
      expectedSignature.length === signature.length &&
      crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature));

    // Signature mismatch: return 400, do NOT mark as paid
    if (!isValid) {
      return res.status(400).json({
        success: false,
        error: 'Payment verification failed: Invalid signature mismatch',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      order_id,
      payment_id,
    });
  } catch (error: any) {
    console.error('Error verifying Razorpay payment:', error);
    return res.status(500).json({
      success: false,
      error: 'Payment verification error',
      message: error?.message || 'Internal server error',
    });
  }
});

export default router;
