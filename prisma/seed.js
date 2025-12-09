import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sellersData = [
  {
    displayName: 'Anadolu Yöresel Lezzetler',
    slug: 'anadolu-yoresel',
    bio: 'Türkiye’nin farklı bölgelerinden seçilmiş yöresel lezzetler.',
    city: 'Ankara',
    category: 'yoresel',
    logoUrl: '/images/shops/anadolu-yoresel/logo.jpg',
    bannerUrl: '/images/shops/anadolu-yoresel/banner.jpg',
    user: {
      create: {
        email: 'anadolu-yoresel@demo.local',
        password: 'demo123',
        role: 'SELLER',
      },
    },
    products: {
      create: [
        {
          title: 'Erzincan Tulum Peyniri',
          subtitle: '1 kg',
          description: 'Geleneksel yöntemlerle üretilmiş Erzincan tulum peyniri.',
          price: 350,
          image: '/images/shops/anadolu-yoresel/products/erzincan-tulum.jpg',
          images: ['/images/shops/anadolu-yoresel/products/erzincan-tulum.jpg'],
          category: 'yoresel',
          stock: 20,
        },
        {
          title: 'Trabzon Tereyağı',
          subtitle: '1 kg',
          description: 'Karadeniz yaylalarından doğal tereyağı.',
          price: 320,
          image: '/images/shops/anadolu-yoresel/products/trabzon-tereyagi.jpg',
          images: ['/images/shops/anadolu-yoresel/products/trabzon-tereyagi.jpg'],
          category: 'yoresel',
          stock: 15,
        },
      ],
    },
  },
  {
    displayName: 'Ege Zanaat Atölyesi',
    slug: 'ege-zanaat-atolyesi',
    bio: 'El yapımı seramik ve dekoratif ürünler.',
    city: 'İzmir',
    category: 'atolye',
    logoUrl: '/images/shops/ege-zanaat-atolyesi/logo.jpg',
    bannerUrl: '/images/shops/ege-zanaat-atolyesi/banner.jpg',
    user: {
      create: {
        email: 'ege-zanaat-atolyesi@demo.local',
        password: 'demo123',
        role: 'SELLER',
      },
    },
    products: {
      create: [
        {
          title: 'El Yapımı Seramik Fincan',
          subtitle: 'Tekli',
          description: 'Tamamen el yapımı, sırlı seramik fincan.',
          price: 180,
          image: '/images/shops/ege-zanaat-atolyesi/products/seramik-fincan.jpg',
          images: ['/images/shops/ege-zanaat-atolyesi/products/seramik-fincan.jpg'],
          category: 'atolye',
          stock: 30,
        },
        {
          title: 'Dekoratif Vazo',
          subtitle: 'Orta boy',
          description: 'Evinize şıklık katacak el yapımı seramik vazo.',
          price: 250,
          image: '/images/shops/ege-zanaat-atolyesi/products/dekoratif-vazo.jpg',
          images: ['/images/shops/ege-zanaat-atolyesi/products/dekoratif-vazo.jpg'],
          category: 'atolye',
          stock: 10,
        },
      ],
    },
  },
];

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.seller.deleteMany();
  await prisma.user.deleteMany();

  for (const sellerData of sellersData) {
    await prisma.seller.create({ data: sellerData });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
