import { Router, Request, Response } from 'express';
import { getStoreSettings, updateStoreSettings } from '../services/data-store';
import { requireAdmin } from '../middleware/auth';

const router = Router();

// GET current store delivery & charge settings
router.get('/', async (_req: Request, res: Response) => {
  try {
    const settings = await getStoreSettings();
    res.json({ success: true, settings });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings', message: (error as Error).message });
  }
});

// PUT / PATCH update store delivery & charge settings
const handleUpdate = async (req: Request, res: Response) => {
  try {
    const body = req.body || {};
    const updated = await updateStoreSettings(body);
    res.json({
      success: true,
      message: 'Store delivery and charges updated successfully',
      settings: updated,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings', message: (error as Error).message });
  }
};

router.put('/', requireAdmin, handleUpdate);
router.patch('/', requireAdmin, handleUpdate);

export default router;
