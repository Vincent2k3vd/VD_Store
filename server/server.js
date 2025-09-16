const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const db = require('./models');
const cookieParser = require('cookie-parser');
const authRouter = require('./routers/authRouter');
const userRouter = require('./routers/userRouter');
const productRouter = require('./routers/productRouter');
const categoryRouter = require('./routers/categoryRouter');
const brandRouter = require('./routers/brandRouter');
const addressRouter = require('./routers/addressRouter');
const orderRouter = require('./routers/orderRouter');
const cartRouter = require('./routers/cartRouter');
const paymentRouter = require('./routers/paymentRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

// Router
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/products', productRouter);
app.use('/api/category', categoryRouter);
app.use('/api/brand', brandRouter);
app.use('/api/address', addressRouter);
app.use('/api/order', orderRouter);
app.use('/api/cart', cartRouter);
app.use('/api/payment', paymentRouter);

// Serve homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route không tồn tại' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Lỗi server' });
});

// Start server
const start = async () => {
    try {
        await db.sequelize.authenticate();
        await db.sequelize.sync();

        console.log("✅ Kết nối database thành công!!");

        const server = app.listen(PORT, () => {
            console.log(`🚀 Server running at http://localhost:${PORT}`);
        });

        process.on('SIGINT', async () => {
            await db.sequelize.close();
            server.close(() => {
                console.log("❌ Đã đóng server!!!");
                process.exit(0);
            });
        });
    } catch (error) {
        console.error("❌ Lỗi kết nối đến database:", error.message);
        process.exit(1);
    }
};

start();
