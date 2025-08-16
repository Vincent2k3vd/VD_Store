const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const hashPassword = (password) => {
    return bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS))
};

module.exports = hashPassword;