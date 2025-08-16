const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const db = require('./models');
const authRouter = require('./routers/authRouter');
const userRouter = require('./routers/userRouter');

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

// Router
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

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
        await db.sequelize.sync(); // ❌ bỏ alter:true khi production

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
