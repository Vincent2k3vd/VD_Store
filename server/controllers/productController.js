const { Category, Product, Brand, ProductImage, ProductSpecification, Value, Option, Variant, Review, User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const buildProductQuery = require("../utils/buildProductQuery");
const logger = require('../utils/logger');

const createProduct = async (req, res) => {
  try {
    const { product_name, description, price, stock, category_id, slug, sku } = req.body;

    if (!product_name || !price || !category_id) {
      logger.warn("Product/Create thiếu thông tin bắt buộc", {
        ip: req.ip,
        body: req.body
      });
      return errorResponse(res, 400, "Tên sản phẩm, giá và danh mục là bắt buộc!");
    }

    const category = await Category.findByPk(category_id);
    if (!category) {
      logger.warn("Product/Create danh mục không tồn tại", {
        ip: req.ip,
        category_id
      });
      return errorResponse(res, 404, "Danh mục không tồn tại!");
    }

    if (slug) {
      const existSlug = await Product.findOne({ where: { slug } });
      if (existSlug) {
        logger.warn("Product/Create slug trùng", { ip: req.ip, slug });
        return errorResponse(res, 400, "Slug đã tồn tại, vui lòng chọn tên khác!");
      }
    }

    if (sku) {
      const existSku = await Product.findOne({ where: { sku } });
      if (existSku) {
        logger.warn("Product/Create sku trùng", { ip: req.ip, sku });
        return errorResponse(res, 400, "SKU đã tồn tại, vui lòng chọn mã khác!");
      }
    }

    const newProduct = await Product.create({
      product_name,
      description,
      price,
      stock,
      category_id,
      slug,
      sku,
      is_new: true
    });

    logger.info("Product/Create thành công", {
      ip: req.ip,
      product_id: newProduct.product_id
    });

    return successResponse(res, 201, "Tạo sản phẩm thành công!", newProduct);
  } catch (error) {
    logger.error("Product/Create thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Có lỗi xảy ra khi tạo sản phẩm!");
  }
};

const getProductId = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      logger.warn("Product/GetById thiếu productId", { ip: req.ip });
      return errorResponse(res, 400, "Mã sản phẩm không hợp lệ!");
    }

    const product = await Product.findByPk(productId, {
      include: [
        { model: Category, as: "category", attributes: ["category_id", "category_name"] },
        { model: Brand, as: "brand", attributes: ["brand_id", "brand_name"] },
        { model: ProductImage, as: "productImages", attributes: ["image_id", "image_url", "is_main", "alt_text"], required: false },
        { model: ProductSpecification, as: "productSpecifications", attributes: ["spec_id", "key", "value"] },
        {
          model: Variant,
          as: "variants",
          attributes: ["variant_id", "sku", "price", "stock", "status"],
          include: [
            {
              model: Value,
              as: "values",
              attributes: ["value_id", "value_name"],
              include: [
                {
                  model: Option,
                  as: "option",
                  attributes: ["option_id", "option_name"]
                }
              ],
              required: false
            }
          ]
        },
        {
          model: Review,
          as: "reviews", // <-- đổi từ "review" thành "reviews"
          attributes: ["review_id", "rating", "comment", "created_at"],
          include: [
            {
              model: User,
              as: "user",
              attributes: ["user_id", "username", "avatar"]
            }
          ],
          required: false
        }
      ]
    });

    if (!product) {
      logger.warn("Product/GetById không tìm thấy", { ip: req.ip, productId });
      return errorResponse(res, 404, "Không tìm thấy sản phẩm!");
    }

    logger.info("Product/GetById thành công", { ip: req.ip, productId });
    return successResponse(res, 200, "Lấy sản phẩm thành công!", { product });
  } catch (error) {
    logger.error("Product/GetById thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
};


const getAllProducts = async (req, res) => {
  try {
    let { page = 1, limit = 10, search, category, brand, minPrice, maxPrice } = req.query;

    page = Math.max(parseInt(page) || 1, 1);
    limit = Math.min(parseInt(limit) || 10, 40);
    const offset = (page - 1) * limit;

    const where = buildProductQuery({ search, category, brand, minPrice, maxPrice });

    const { count, rows } = await Product.findAndCountAll({
      where,
      include: [
        { model: Category, as: "category", attributes: ["category_id", "category_name"] },
        { model: Brand, as: "brand", attributes: ["brand_id", "brand_name"] },
        { model: ProductImage, as: "productImages", attributes: ["image_id", "image_url", "is_main", "alt_text"], where: { is_main: true}, required: false
        }
      ],
      attributes: ["product_id", "product_name", "price", "description", "status", "saleoff", "stock"],
      limit,
      offset,
      order: [["product_id", "DESC"]]
    });

    logger.info("Product/GetAll thành công", {
      ip: req.ip,
      total: count,
      page,
      limit
    });

    return successResponse(res, 200, "Lấy dữ liệu thành công!", {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
      data: rows
    });
  } catch (error) {
    logger.error("Product/GetAll thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
};

const getNew = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: products } = await Product.findAndCountAll({
      where: { 
        is_new: true,
        status: 'active'
      },
      attributes: [
        "product_id", "product_name", "sku", "slug", 
        "description", "price", "stock", "status","saleoff", "is_new", 
      ],
      include: [
        {
          model: ProductImage,
          as: "productImages",
          attributes: ["image_id", "image_url", "is_main", "alt_text"],
          where: { is_main: true},
          required: false
        }
      ],
      order: [["product_id", "ASC"]],
      limit,
      offset,
    });

    if (products.length === 0) {
      logger.warn("Product/Không còn sản phẩm mới", { ip: req.ip });
      return errorResponse(res, 404, "Không tìm thấy sản phẩm mới nào!");
    }

    logger.info("Product/GetNew thành công", {
      ip: req.ip,
      total: count,
      page,
      limit
    });

    return successResponse(res, 200, "Lấy dữ liệu thành công!", {
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      hasNextPage: page * limit < count,
      hasPrevPage: page > 1,
      products,
    });
  } catch (error) {
    logger.error("Product/getNew thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
};


const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { product_name, slug, sku, description, price, stock, status, is_new } = req.body;

    if (!productId) {
      logger.warn("Product/Update thiếu productId", { ip: req.ip });
      return errorResponse(res, 400, "Thiếu mã sản phẩm!");
    }

    const product = await Product.findByPk(productId);
    if (!product) {
      logger.warn("Product/Update không tìm thấy", { ip: req.ip, productId });
      return errorResponse(res, 404, "Không tìm thấy sản phẩm!");
    }

    await Product.update(
      { product_name, slug, sku, description, price, stock, status, is_new },
      { where: { product_id: productId } }
    );

    logger.info("Product/Update thành công", { ip: req.ip, productId });

    return successResponse(res, 200, "Cập nhật sản phẩm thành công!");
  } catch (error) {
    logger.error("Product/Update thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
};

const updateStatus = async (req, res) => {
  try {
    const { productId } = req.params;
    const { status } = req.body;

    if (!productId || typeof status === "undefined") {
      logger.warn("Product/UpdateStatus thiếu dữ liệu", { ip: req.ip, body: req.body });
      return errorResponse(res, 400, "Thiếu mã sản phẩm hoặc trạng thái!");
    }

    const product = await Product.findByPk(productId);
    if (!product) {
      logger.warn("Product/UpdateStatus không tìm thấy", { ip: req.ip, productId });
      return errorResponse(res, 404, "Không tìm thấy sản phẩm!");
    }

    product.status = status;
    await product.save();

    logger.info("Product/UpdateStatus thành công", { ip: req.ip, productId, status });
    return successResponse(res, 200, "Cập nhật trạng thái thành công!", product);
  } catch (error) {
    logger.error("Product/UpdateStatus thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
};

const updateStock = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!productId || isNaN(parseInt(quantity))) {
      logger.warn("Product/UpdateStock dữ liệu không hợp lệ", { ip: req.ip, body: req.body });
      return errorResponse(res, 400, "Thiếu mã sản phẩm hoặc số lượng sản phẩm không hợp lệ!");
    }

    const product = await Product.findByPk(productId);
    if (!product) {
      logger.warn("Product/UpdateStock không tìm thấy", { ip: req.ip, productId });
      return errorResponse(res, 404, "Không tìm thấy sản phẩm!");
    }

    if (parseInt(quantity) >= 0) {
      product.stock = parseInt(quantity);
      await product.save();

      logger.info("Product/UpdateStock thành công", { ip: req.ip, productId, quantity });
      return successResponse(res, 200, "Cập nhật số lượng thành công!", product);
    } else {
      logger.warn("Product/UpdateStock số lượng không hợp lệ", { ip: req.ip, quantity });
      return errorResponse(res, 400, "Số lượng không hợp lệ!");
    }
  } catch (error) {
    logger.error("Product/UpdateStock thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
};

const deleteProduct = async (req, res) => {
  try {
    const {productId} = req.params;

    if(!productId){
      logger.warn("Product/deleteProduct thiếu dữ liệu", { ip: req.ip, body: req.body });
      return errorResponse(res, 400, "Thiếu mã sản phẩm!");
    };

    const product = await Product.findByPk(productId);

    if(!product){
      logger.warn("Product/deleteProduct không tìm thấy", { ip: req.ip, productId });
      return errorResponse(res, 404, "Không tìm thấy sản phẩm!");
    };

    await Product.update(
      {stock: 0},{ where: { product_id: productId }}
    );
    await Product.detroy({ where: { product_id: productId }});

    logger.info("Product/deleteProduct thành công", { ip: req.ip, productId });
    return successResponse(res, 200, "Xóa sản phẩm thành công thành công!", product);
  } catch (error) {
    logger.error("Product/deleteProduct thất bại", {
      ip: req.ip,
      error: error.message,
      stack: error.stack
    });
    return errorResponse(res, 500, "Lỗi server, vui lòng thử lại!");
  }
}

module.exports = { 
  createProduct, 
  getProductId, 
  getAllProducts, 
  getNew, 
  updateProduct, 
  updateStatus, 
  updateStock, 
  deleteProduct 
};
