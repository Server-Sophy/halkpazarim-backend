import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

const demoSeller = {
  id: 'demo-seller-isiklar',
  displayName: 'Erzurum Işıklar Yöresel Ürünler',
  slug: 'erzurum-isiklar-yoresel-urunler',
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
  sellerSlug: demoSeller.slug,
}));

router.get("/products", async (req, res) => {
  try {
    const items = await prisma.product.findMany({ orderBy: { title: "asc" } });
    if (!items || items.length === 0) {
      return res.json(demoProducts);
    }
    res.json(items);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const item = await prisma.product.findUnique({
      where: { id: req.params.id },
    });
    if (!item) {
      const demoItem = demoProducts.find((p) => p.id === req.params.id);
      if (demoItem) {
        return res.json(demoItem);
      }
      return res.status(404).json({ error: "Not found" });
    }
    res.json(item);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal error" });
  }
});

export default router;
