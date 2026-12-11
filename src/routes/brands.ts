import { Router, Request, Response } from 'express';
import { getBrands, createOrUpdateBrand, deleteBrand } from '../services/data-store';
import { requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const brands = await getBrands();
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.json(brands);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch brands', message: (error as Error).message });
  }
});

// POST add new brand
router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Brand name is required' });
    }
    const saved = await createOrUpdateBrand(req.body);
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create brand', message: (error as Error).message });
  }
});

// PUT update brand
router.put('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const saved = await createOrUpdateBrand({
      ...req.body,
      _id: req.params.id,
    });
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update brand', message: (error as Error).message });
  }
});

// DELETE remove brand
router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    await deleteBrand(req.params.id);
    res.json({ success: true, message: 'Brand deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete brand', message: (error as Error).message });
  }
});

export default router;
