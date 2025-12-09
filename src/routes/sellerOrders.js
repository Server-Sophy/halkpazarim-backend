import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const seller = await prisma.seller.findUnique({
      where: { userId: req.user.userId },
    });

    if (!seller) {
      return res.status(404).json({ success: false, error: 'Seller not found' });
    }

    const orders = await prisma.order.findMany({
      where: {
        items: {
          some: {
            product: {
              sellerId: seller.id,
            },
          },
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const result = orders.map((order) => ({
      id: order.id,
      createdAt: order.createdAt,
      customerName: order.customerName ?? null,
      customerEmail: order.customerEmail ?? null,
      customerPhone: order.customerPhone ?? null,
      customerAddress: order.customerAddress ?? null,
      total: order.total ?? null,
      paymentStatus: order.paymentStatus ?? order.status ?? null,
      items: order.items
        .filter((item) => item.product && item.product.sellerId === seller.id)
        .map((item) => ({
          id: item.id,
          productId: item.productId,
          productTitle: item.product?.title,
          quantity: item.qty,
          unitPrice: item.price,
        })),
    }));

    return res.json({ success: true, orders: result });
  } catch (error) {
    console.error('List seller orders error:', error);
    return res.status(500).json({ success: false, error: 'Siparişler alınırken bir hata oluştu' });
  }
});

export default router;
