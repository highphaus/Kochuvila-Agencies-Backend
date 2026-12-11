import { Router, Request, Response } from 'express';
import { getCategories, createOrUpdateCategory, deleteCategory } from '../services/data-store';
import { requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const categories = await getCategories();
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories', message: (error as Error).message });
  }
});

// POST add new category
router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Category name is required' });
    }
    const saved = await createOrUpdateCategory(req.body);
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category', message: (error as Error).message });
  }
});

// PUT update category
router.put('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const saved = await createOrUpdateCategory({
      ...req.body,
      _id: req.params.id,
    });
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update category', message: (error as Error).message });
  }
});

// DELETE remove category
router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    await deleteCategory(req.params.id);
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category', message: (error as Error).message });
  }
});

export default router;
