import { Router, Request, Response } from 'express';
import {
  getReviews,
  getReviewById,
  createOrUpdateReview,
  deleteReview,
} from '../services/data-store';
import { AuthenticatedRequest, createRateLimiter, optionalAuth, requireAdmin } from '../middleware/auth';

const router = Router();
const reviewLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 15 });

// GET all reviews or reviews for a specific product
router.get('/', async (req: Request, res: Response) => {
  try {
    const { productId } = req.query;
    const reviews = await getReviews(productId ? String(productId) : undefined);
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=60');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews', message: (error as Error).message });
  }
});

// GET review by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const review = await getReviewById(req.params.id);
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch review', message: (error as Error).message });
  }
});

// POST create new review
router.post('/', reviewLimiter, optionalAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { productId, userName, rating, headline, comment } = req.body;
    if (!userName || !comment) {
      return res.status(400).json({ error: 'Reviewer name and review comment are required' });
    }

    const numericRating = rating !== undefined ? Math.min(5, Math.max(1, Math.round(Number(rating)))) : 5;
    const isAdminUser = req.user?.role === 'admin' || req.user?.role === 'manager';

    const created = await createOrUpdateReview({
      productId: productId || 'prod-app-01',
      productName: req.body.productName,
      userName: String(userName).trim(),
      userEmail: req.user?.email || (req.body.userEmail ? String(req.body.userEmail).trim() : undefined),
      rating: Number.isNaN(numericRating) ? 5 : numericRating,
      headline: String(headline || 'Customer Review').trim(),
      comment: String(comment).trim(),
      verifiedPurchase: isAdminUser ? req.body.verifiedPurchase !== false : Boolean(req.user),
    });

    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review', message: (error as Error).message });
  }
});

// PUT update existing review
router.put('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const updated = await createOrUpdateReview({
      ...req.body,
      _id: req.params.id,
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update review', message: (error as Error).message });
  }
});

// DELETE remove review
router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const success = await deleteReview(req.params.id);
    res.json({ success, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review', message: (error as Error).message });
  }
});

export default router;
