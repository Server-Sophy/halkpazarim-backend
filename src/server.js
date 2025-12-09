import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productsRouter from './routes/products.js';
import sellersRouter from './routes/sellers.js';
import checkoutRouter from './routes/checkout.js';
import authRouter from './routes/auth.js';
import sellerProductsRouter from './routes/sellerProducts.js';
import sellerOrdersRouter from './routes/sellerOrders.js';
import { attachUser, requireAuth, requireSeller } from './middleware/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(attachUser);
app.use('/api', productsRouter);
app.use('/api/sellers', sellersRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/auth', authRouter);
app.use('/api/seller/products', requireAuth, requireSeller, sellerProductsRouter);
app.use('/api/seller/orders', requireAuth, requireSeller, sellerOrdersRouter);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
