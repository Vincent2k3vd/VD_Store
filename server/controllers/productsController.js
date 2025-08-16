const {Category, Product } = require('../models');


const createProduct = async (req, res) => {
    try {
        const {slug, sku, product_name, description, price, stock, category_id} = req.body;

        const existSlug = await Product.findOne({ where: { slug } });
        if (existSlug) {
            return errorResponse(res, 400, "Slug đã tồn tại, vui lòng chọn tên khác!");
        }
    } catch (error) {
        
    }
}