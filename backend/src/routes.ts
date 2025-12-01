import { Express } from 'express';
import { store } from './store';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
  category: z.string().min(1),
  description: z.string(),
  discountPercent: z.number().min(0).max(100).optional(),
});

const bulkUpdateSchema = z.object({
  ids: z.array(z.string()),
  discountPercent: z.number().min(0).max(100),
});

export function setupRoutes(app: Express) {
  // GET /api/products
  app.get('/api/products', (req, res) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || '';
    
    const result = store.getProducts({ page, limit, search });
    res.json(result);
  });

  // GET /api/products/:id
  app.get('/api/products/:id', (req, res) => {
    const product = store.getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  // POST /api/products
  app.post('/api/products', (req, res) => {
    try {
      const data = productSchema.parse(req.body);
      const newProduct = store.addProduct(data);
      res.status(201).json(newProduct);
    } catch (error) {
      res.status(400).json({ error: 'Invalid input' });
    }
  });

  // PUT /api/products/bulk-update-price (MUST be before /:id route)
  app.put('/api/products/bulk-update-price', (req, res) => {
    try {
      const { ids, discountPercent } = bulkUpdateSchema.parse(req.body);
      store.bulkUpdatePrice(ids, discountPercent);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: 'Invalid input' });
    }
  });

  // PUT /api/products/:id
  app.put('/api/products/:id', (req, res) => {
    try {
      const data = productSchema.parse(req.body);
      const updatedProduct = store.updateProduct(req.params.id, data);
      if (!updatedProduct) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (error) {
      res.status(400).json({ error: 'Invalid input' });
    }
  });

  // DELETE /api/products/:id
  app.delete('/api/products/:id', (req, res) => {
    const success = store.deleteProduct(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(204).send();
  });
}

