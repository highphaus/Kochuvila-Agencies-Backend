import { Router, Request, Response } from 'express';
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from '../services/data-store';
import {
  sendOrderConfirmationEmail,
  sendAdminOrderNotificationEmail,
} from '../services/email';
import {
  AuthenticatedRequest,
  createRateLimiter,
  optionalAuth,
  requireAdmin,
  requireAuth,
} from '../middleware/auth';
import { verifyRazorpaySignature } from './payment';

const router = Router();
const orderCreateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 20 });

// GET /api/orders -> Admin gets all orders; authenticated customers get only their own orders
router.get('/', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orders = await getOrders();
    const role = req.user?.role;
    if (role === 'admin' || role === 'manager') {
      return res.json(orders);
    }

    const userEmail = req.user?.email?.toLowerCase();
    const userId = req.user?.userId;
    const ownOrders = orders.filter(
      (o) =>
        (userId && o.customer?.userId === userId) ||
        (userEmail && o.customer?.email?.toLowerCase() === userEmail)
    );
    res.json(ownOrders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders', message: (error as Error).message });
  }
});

// GET /api/orders/:id -> Owner/Admin gets full order; public tracking lookup redacts sensitive contact PII
router.get('/:id', optionalAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const order = await getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const isAdmin = req.user?.role === 'admin' || req.user?.role === 'manager';
    const isOwner =
      (req.user?.userId && order.customer?.userId === req.user.userId) ||
      (req.user?.email && order.customer?.email?.toLowerCase() === req.user.email.toLowerCase());

    if (isAdmin || isOwner) {
      return res.json(order);
    }

    const maskedPhone = order.customer?.phone
      ? `******${String(order.customer.phone).replace(/\D/g, '').slice(-4)}`
      : '';
    return res.json({
      ...order,
      customer: {
        fullName: order.customer?.fullName || 'Valued Customer',
        email: '',
        phone: maskedPhone,
        address: {
          fullName: order.customer?.address?.fullName || '',
          phone: maskedPhone,
          street: 'Protected for privacy',
          landmark: '',
          city: order.customer?.address?.city || '',
          district: order.customer?.address?.district || '',
          state: order.customer?.address?.state || 'Kerala',
          pincode: order.customer?.address?.pincode || '',
        },
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order', message: (error as Error).message });
  }
});

router.post('/', orderCreateLimiter, optionalAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const body = { ...req.body };
    if (!body.customer || !body.customer.fullName || !body.customer.phone) {
      return res.status(400).json({ error: 'Customer name and phone number are required' });
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    // Bind verified userId if signed in
    if (req.user?.userId) {
      body.customer = {
        ...body.customer,
        userId: req.user.userId,
      };
    }

    // Never trust unverified client-claimed paymentStatus === 'paid'
    let verifiedPaymentStatus: 'pending' | 'paid' = 'pending';
    if (body.paymentMethod === 'online') {
      const rzpOrderId = body.razorpay_order_id || body.razorpayOrderId;
      const rzpPaymentId = body.razorpay_payment_id || body.razorpayPaymentId;
      const rzpSignature = body.razorpay_signature || body.razorpaySignature;
      try {
        if (rzpOrderId && rzpPaymentId && rzpSignature && verifyRazorpaySignature(rzpOrderId, rzpPaymentId, rzpSignature)) {
          verifiedPaymentStatus = 'paid';
        }
      } catch {
        verifiedPaymentStatus = 'pending';
      }
      if (body.paymentStatus === 'paid' && verifiedPaymentStatus !== 'paid' && req.user?.role === 'admin') {
        verifiedPaymentStatus = 'paid';
      }
    }
    body.paymentStatus = verifiedPaymentStatus;

    const created = await createOrder(body);

    // Send emails asynchronously (doesn't block order response)
    sendOrderConfirmationEmail(created).catch((err) =>
      console.error('Failed to send customer order confirmation email:', err)
    );
    sendAdminOrderNotificationEmail(created).catch((err) =>
      console.error('Failed to send admin order notification email:', err)
    );

    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order', message: (error as Error).message });
  }
});

router.patch('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { status, orderStatus, notes, courierService, trackingId, trackingUrl } = req.body;
    if (!status && !orderStatus && courierService === undefined && trackingId === undefined) {
      return res.status(400).json({ error: 'Order status or tracking information is required' });
    }

    const updated = await updateOrderStatus(req.params.id, {
      status: status || orderStatus,
      notes,
      courierService,
      trackingId,
      trackingUrl,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order status or tracking details', message: (error as Error).message });
  }
});

router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const success = await deleteOrder(req.params.id);
    res.json({ success, message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order', message: (error as Error).message });
  }
});

export default router;
