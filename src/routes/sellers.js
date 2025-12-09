import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/sellers
// Tüm aktif satıcıları listeler
router.get('/', async (req, res) => {
  try {
    const sellers = await prisma.seller.findMany({
      select: {
        id: true,
        displayName: true,
        slug: true,
        bio: true,
        city: true,
        category: true,
        logoUrl: true,
        bannerUrl: true,
        createdAt: true,
      },
      orderBy: {
        displayName: 'asc',
      },
    });

    res.json(sellers);
  } catch (error) {
    console.error('Error fetching sellers:', error);
    res.status(500).json({ error: 'Satıcılar alınırken bir hata oluştu.' });
  }
});

// GET /api/sellers/:slug
// Slug'a göre tek satıcıyı ve ürünlerini getirir
router.get('/:slug', async (req, res) => {
  const { slug } = req.params;

  try {
    const seller = await prisma.seller.findUnique({
      where: { slug },
      include: {
        products: {
          where: {
            isActive: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!seller) {
      return res.status(404).json({ error: 'Satıcı bulunamadı.' });
    }

    res.json(seller);
  } catch (error) {
    console.error('Error fetching seller detail:', error);
    res.status(500).json({ error: 'Satıcı detayları alınırken bir hata oluştu.' });
  }
});

export default router;
