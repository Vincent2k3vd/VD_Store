const { Sequelize } = require('sequelize');
const dotenv = require ('dotenv');
dotenv.config();

const sequelize =  new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql',
        timezone: '+07:00',
        logging: process.env.NODE === 'dev' ? console.log : false,
        define: {
            charset: 'utf8mb4',
            collate: 'utf8mb4_unicode_ci',
            underscored: false,
            freezeTableName: false,
            timestamps: false
        }
    }
);

module.exports = sequelize; 