const sequelize = require ('./config/database.js');
const model = require('./models/index.js');

const syncDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Kết nối db thành công!!");

        await sequelize.sync({alter: true});
        console.log("✅ Đồng bộ db thành công!!");
    } catch (err) {
        console.log("Lỗi trong quá trình đồng bộ database!!", err);
    } finally{
        await sequelize.close();
    }
}

module.exports = syncDB();