const jwt = require("jsonwebtoken");

const verifyRefreshToken = async (req, res, next) =>{

    const token = req.cookies.refreshToken;

    if (!token) {
        return res.status(401).json({ message: "Refresh token không tồn tại" });
    };

    jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Refresh token không hợp lệ hoặc đã hết hạn" });
        }

        req.user = decoded;
        if(process.env.NODE_ENV === 'dev'){
            console.log("Người dùng refresh token:", req.user);
        };    
        next();
  });
};

module.exports = verifyRefreshToken;