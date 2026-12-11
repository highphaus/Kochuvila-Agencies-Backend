import { Router, Request, Response } from 'express';
import {
  getProducts,
  getProductBySlug,
  createOrUpdateProduct,
  deleteProduct,
} from '../services/data-store';
import { requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      category,
      subcategory,
      brand,
      search,
      minPrice,
      maxPrice,
      rating,
      isFeatured,
      isDeal,
      sort,
      page,
      limit,
    } = req.query;

    const data = await getProducts({
      category: category as string,
      subcategory: subcategory as string,
      brand: brand as string,
      search: search as string,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      rating: rating ? Number(rating) : undefined,
      isFeatured: isFeatured === 'true' ? true : undefined,
      isDeal: isDeal === 'true' ? true : undefined,
      sort: sort as string,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 24,
    });

    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products', message: (error as Error).message });
  }
});

router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const product = await getProductBySlug(req.params.slug);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product', message: (error as Error).message });
  }
});

router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const body = { ...req.body };
    const name = body.name || body.title;
    const price = body.price !== undefined ? body.price : (body.salePrice !== undefined ? body.salePrice : body.regularPrice);
    const category = body.category;
    if (!name || price === undefined || !category) {
      return res.status(400).json({ error: 'Name/title, price, and category are required' });
    }
    body.name = name;
    body.title = name;
    body.price = Number(price);
    body.salePrice = Number(price);
    if (body.regularPrice !== undefined) body.mrp = Number(body.regularPrice);
    if (body.mrp !== undefined) body.regularPrice = Number(body.mrp);
    if (body.stockCount !== undefined && body.stock === undefined) body.stock = Number(body.stockCount);
    if (body.stock !== undefined && body.stockCount === undefined) body.stockCount = Number(body.stock);

    const created = await createOrUpdateProduct(body);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product', message: (error as Error).message });
  }
});

router.put('/:slug', requireAdmin, async (req: Request, res: Response) => {
  try {
    const existing = await getProductBySlug(req.params.slug);
    const body = { ...req.body };
    if (body.title && !body.name) body.name = body.title;
    if (body.name && !body.title) body.title = body.name;
    if (body.salePrice !== undefined && body.price === undefined) body.price = Number(body.salePrice);
    if (body.regularPrice !== undefined && body.mrp === undefined) body.mrp = Number(body.regularPrice);
    if (body.stockCount !== undefined && body.stock === undefined) body.stock = Number(body.stockCount);

    const updated = await createOrUpdateProduct({
      ...(existing || {}),
      ...body,
      _id: existing?._id || body._id,
      slug: body.slug || existing?.slug || (req.params.slug.startsWith('prod-') ? undefined : req.params.slug),
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product', message: (error as Error).message });
  }
});

router.delete('/:slug', requireAdmin, async (req: Request, res: Response) => {
  try {
    const product = await getProductBySlug(req.params.slug);
    const idToDelete = product ? product._id : req.params.slug;
    await deleteProduct(idToDelete);
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product', message: (error as Error).message });
  }
});

router.patch('/:slug/stock', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { inStock, stock } = req.body;
    const product = await getProductBySlug(req.params.slug);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const updated = await createOrUpdateProduct({
      ...product,
      inStock: inStock !== undefined ? inStock : (stock !== undefined ? stock > 0 : product.inStock),
      stock: stock !== undefined ? stock : (inStock === false ? 0 : (product.stock || 5)),
    });
    res.json({ success: true, product: updated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update stock', message: (error as Error).message });
  }
});

export default router;
