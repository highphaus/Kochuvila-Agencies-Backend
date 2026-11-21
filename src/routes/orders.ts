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

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const orders = await getOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders', message: (error as Error).message });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const order = await getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order', message: (error as Error).message });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const body = req.body;
    if (!body.customer || !body.customer.fullName || !body.customer.phone) {
      return res.status(400).json({ error: 'Customer name and phone number are required' });
    }
    if (!body.items || body.items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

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

router.patch('/:id', async (req: Request, res: Response) => {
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

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const success = await deleteOrder(req.params.id);
    res.json({ success, message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order', message: (error as Error).message });
  }
});

export default router;
