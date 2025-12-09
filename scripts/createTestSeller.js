import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const email = 'testuser@example.com';

  console.log('Kullanıcı aranıyor:', email);

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    console.error('Bu email ile user bulunamadı:', email);
    return;
  }

  if (user.role !== 'SELLER') {
    await prisma.user.update({
      where: { id: user.id },
      data: { role: 'SELLER' },
    });
    console.log('Kullanıcının rolü SELLER olarak güncellendi.');
  } else {
    console.log('Kullanıcı zaten SELLER rolünde.');
  }

  let seller = await prisma.seller.findUnique({
    where: { userId: user.id },
  });

  if (!seller) {
    seller = await prisma.seller.create({
      data: {
        userId: user.id,
        displayName: 'Test Kullanıcı Dükkanı',
        slug: 'test-kullanici-dukkan',
        city: 'Ankara',
        category: 'yoresel',
        bio: 'Bu, testuser@example.com için oluşturulmuş test satıcı kaydıdır.',
        logoUrl: '/images/sellers/test-seller-logo.jpg',
        bannerUrl: '/images/sellers/test-seller-banner.jpg',
      },
    });
    console.log('Yeni Seller kaydı oluşturuldu:', seller.id);
  } else {
    console.log('Bu kullanıcıya ait Seller zaten var:', seller.id);
  }

  console.log('İşlem tamamlandı.');
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
