import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();
const GUEST_EMAIL = 'guest@halkpazarim.com';

router.post('/', async (req, res) => {
  try {
    const { cartItems, customer } = req.body || {};

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ success: false, error: 'Sepet boş olamaz.' });
    }

    if (!customer?.name || !customer?.phone) {
      return res.status(400).json({ success: false, error: 'Müşteri adı ve telefon zorunludur.' });
    }

    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    let guestUser = await prisma.user.findUnique({ where: { email: GUEST_EMAIL } });
    if (!guestUser) {
      guestUser = await prisma.user.create({
        data: {
          email: GUEST_EMAIL,
          password: 'guest',
          role: 'CUSTOMER',
        },
      });
    }

    const order = await prisma.order.create({
      data: {
        userId: guestUser.id,
        total,
        status: 'pending',
        paymentMethod: 'havale',
        paymentStatus: 'pending',
        customerName: customer.name ?? null,
        customerEmail: customer.email ?? null,
        customerPhone: customer.phone ?? null,
        customerAddress: customer.address ?? null,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            title: item.title,
            price: item.price,
            qty: item.qty,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    const orderCode = `HPZ-${order.id.slice(0, 8).toUpperCase()}`;

    const bankInfo = {
      bankName: 'Örnek Banka',
      iban: 'TR00 0000 0000 0000 0000 0000 00',
      accountName: 'Halkpazarım Ticaret',
    };

    return res.status(201).json({
      success: true,
      message: 'Siparişiniz oluşturuldu. Lütfen havale/EFT işlemini aşağıdaki bilgilere göre yapın.',
      orderId: order.id,
      orderCode,
      total,
      currency: 'TRY',
      bankInfo,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(500).json({ success: false, error: 'Sipariş oluşturulurken bir hata oluştu.' });
  }
});

export default router;
