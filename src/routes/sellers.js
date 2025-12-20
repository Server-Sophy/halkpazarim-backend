import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

const demoSeller = {
  id: 'demo-seller-isiklar',
  displayName: 'Erzurum Işıklar Yöresel Ürünler',
  slug: 'erzurum-isiklar-yoresel-urunler',
  city: 'Erzurum',
  category: 'yoresel',
  bio: 'Erzurum yöresine ait doğal ve geleneksel ürünlerin, sınırlı üretim modeliyle ve doğrudan tedarik yoluyla tüketiciye ulaştırıldığı pilot satış mağazasıdır.',
  logoUrl: '/images/sellers/isiklar-logo.jpg',
  bannerUrl: '/images/sellers/isiklar-banner.jpg',
  createdAt: new Date(),
};

const demoProducts = [
  {
    id: 'isiklar-kavurma-500g',
    title: 'Erzurum Kavurması (500 g)',
    subtitle: '500 g',
    description: 'Erzurum bölgesine ait geleneksel yöntemlerle hazırlanan dana kavurması.',
    price: 750,
    image: '/images/products/kavurma.jpg',
    images: ['/images/products/kavurma.jpg'],
    category: 'yoresel',
    stock: 50,
  },
  {
    id: 'isiklar-tereyagi-1kg',
    title: 'Tereyağı (1 kg)',
    subtitle: '1 kg',
    description: 'Doğal yayık tereyağı, katkısız ve yöresel üretim.',
    price: 420,
    image: '/images/products/tereyagi.jpg',
    images: ['/images/products/tereyagi.jpg'],
    category: 'yoresel',
    stock: 50,
  },
  {
    id: 'isiklar-olgun-peynir-1kg',
    title: 'Olgunlaştırılmış Peynir (1 kg)',
    subtitle: '1 kg',
    description: 'Geleneksel yöntemlerle olgunlaştırılmış tam yağlı peynir.',
    price: 480,
    image: '/images/products/peynir.jpg',
    images: ['/images/products/peynir.jpg'],
    category: 'yoresel',
    stock: 50,
  },
  {
    id: 'isiklar-bal-1kg',
    title: 'Doğal Bal (1 kg)',
    subtitle: '1 kg',
    description: 'Erzurum yaylalarından elde edilen doğal çiçek balı.',
    price: 520,
    image: '/images/products/bal.jpg',
    images: ['/images/products/bal.jpg'],
    category: 'yoresel',
    stock: 50,
  },
  {
    id: 'isiklar-kasar-1kg',
    title: 'Kaşar Peyniri (1 kg)',
    subtitle: '1 kg',
    description: 'Erzurum kaşarı, sert yapılı ve aromatik lezzet.',
    price: 390,
    image: '/images/products/kasar.jpg',
    images: ['/images/products/kasar.jpg'],
    category: 'yoresel',
    stock: 50,
  },
  {
    id: 'isiklar-keci-peyniri-1kg',
    title: 'Keçi Peyniri (1 kg)',
    subtitle: '1 kg',
    description: 'Doğal fermantasyonla üretilmiş yöresel keçi peyniri.',
    price: 450,
    image: '/images/products/keci-peyniri.jpg',
    images: ['/images/products/keci-peyniri.jpg'],
    category: 'yoresel',
    stock: 50,
  },
].map((product) => ({
  ...product,
  sellerId: demoSeller.id,
  createdAt: new Date(),
}));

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

    if (!sellers || sellers.length === 0) {
      return res.json([demoSeller]);
    }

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
      if (slug === demoSeller.slug) {
        return res.json({ ...demoSeller, products: demoProducts });
      }
      return res.status(404).json({ error: 'Satıcı bulunamadı.' });
    }

    res.json(seller);
  } catch (error) {
    console.error('Error fetching seller detail:', error);
    res.status(500).json({ error: 'Satıcı detayları alınırken bir hata oluştu.' });
  }
});

export default router;
