import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = express.Router();

async function getSellerByUserId(userId) {
  return prisma.seller.findUnique({
    where: { userId },
  });
}

router.get('/', async (req, res) => {
  try {
    const seller = await getSellerByUserId(req.user.userId);
    if (!seller) {
      return res.status(404).json({ success: false, error: 'Seller not found' });
    }

    const products = await prisma.product.findMany({
      where: { sellerId: seller.id },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({ success: true, products });
  } catch (error) {
    console.error('List seller products error:', error);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const seller = await getSellerByUserId(req.user.userId);
    if (!seller) {
      return res.status(404).json({ success: false, error: 'Seller not found' });
    }

    const { title, subtitle, description, price, image, category, images, stock } = req.body || {};

    if (!title || !description || price === undefined || price === null || !image || !category) {
      return res.status(400).json({ success: false, error: 'Missing required fields.' });
    }

    const priceValue = Number(price);
    if (Number.isNaN(priceValue)) {
      return res.status(400).json({ success: false, error: 'Price must be a number.' });
    }

    const imagesArray = Array.isArray(images)
      ? images
      : image
        ? [image]
        : [];

    const product = await prisma.product.create({
      data: {
        title,
        subtitle: subtitle ?? '',
        description,
        price: priceValue,
        image,
        images: imagesArray,
        category,
        stock: typeof stock === 'number' ? stock : undefined,
        sellerId: seller.id,
      },
    });

    return res.status(201).json({ success: true, product });
  } catch (error) {
    console.error('Create seller product error:', error);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const seller = await getSellerByUserId(req.user.userId);
    if (!seller) {
      return res.status(404).json({ success: false, error: 'Seller not found' });
    }

    const product = await prisma.product.findUnique({ where: { id: req.params.id } });
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    if (product.sellerId !== seller.id) {
      return res.status(403).json({ success: false, error: 'Cannot modify another seller product' });
    }

    const { title, subtitle, description, price, image, category, images, stock, isActive } = req.body || {};
    const data = {};

    if (title !== undefined) data.title = title;
    if (subtitle !== undefined) data.subtitle = subtitle;
    if (description !== undefined) data.description = description;
    if (price !== undefined) {
      const priceValue = Number(price);
      if (Number.isNaN(priceValue)) {
        return res.status(400).json({ success: false, error: 'Price must be a number.' });
      }
      data.price = priceValue;
    }
    if (image !== undefined) data.image = image;
    if (category !== undefined) data.category = category;
    if (images !== undefined) {
      data.images = Array.isArray(images)
        ? images
        : image
          ? [image]
          : [];
    }
    if (stock !== undefined) {
      data.stock = Number(stock);
    }
    if (isActive !== undefined) data.isActive = Boolean(isActive);

    const updated = await prisma.product.update({
      where: { id: req.params.id },
      data,
    });

    return res.json({ success: true, product: updated });
  } catch (error) {
    console.error('Update seller product error:', error);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const seller = await getSellerByUserId(req.user.userId);
    if (!seller) {
      return res.status(404).json({ success: false, error: 'Seller not found' });
    }

    const product = await prisma.product.findUnique({ where: { id: req.params.id } });
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    if (product.sellerId !== seller.id) {
      return res.status(403).json({ success: false, error: 'Cannot delete another seller product' });
    }

    await prisma.product.delete({ where: { id: req.params.id } });

    return res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    console.error('Delete seller product error:', error);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
