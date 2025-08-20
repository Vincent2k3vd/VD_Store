const router = require("express").Router();
const verifyToken = require("../middlewares/verifyToken");
const verifyRole = require("../middlewares/verifyRole");
const productController = require("../controllers/productController");

/**
 * @route   GET /api/products
 * @desc    Lấy danh sách tất cả sản phẩm (có filter, search, pagination)
 * @access  Public
 * @headers Không cần
 * @query   ?page=1&limit=10&search=keyword
 */
router.get("/", productController.getAllProducts);

/**
 * @route   GET /api/products/new
 * @desc    Lấy danh sách sản phẩm mới (có phân trang)
 * @access  Public
 * @headers Không cần
 * @query   ?page=1&limit=5
 */
router.get("/new", productController.getNew);

/**
 * @route   GET /api/products/:productId
 * @desc    Lấy chi tiết 1 sản phẩm theo ID
 * @access  Public
 * @headers Không cần
 */
router.get("/:productId", productController.getProductId);

/**
 * @route   POST /api/products
 * @desc    Tạo mới sản phẩm
 * @access  Private (Admin)
 * @headers Authorization: Bearer <token>
 * @body    {
 *            "product_name": "Áo thun nam",
 *            "slug": "ao-thun-nam",
 *            "sku": "TS001",
 *            "description": "Áo thun cotton 100%",
 *            "price": 199000,
 *            "stock": 50,
 *            "status": "active",
 *            "is_new": true,
 *            "category_id": 1
 *          }
 */
router.post("/", verifyToken, verifyRole([2,3]), productController.createProduct);

/**
 * @route   PUT /api/products/:productId
 * @desc    Cập nhật toàn bộ thông tin sản phẩm
 * @access  Private (Admin)
 * @headers Authorization: Bearer <token>
 * @body    {
 *            "product_name": "Áo thun nam tay dài",
 *            "slug": "ao-thun-nam-tay-dai",
 *            "sku": "TS002",
 *            "description": "Áo thun cotton 2 chiều",
 *            "price": 249000,
 *            "stock": 30,
 *            "status": "active",
 *            "is_new": false,
 *            "category_id": 1
 *          }
 */
router.put("/:productId", verifyToken, verifyRole([2,3]), productController.updateProduct);

/**
 * @route   PATCH /api/products/:productId/status
 * @desc    Cập nhật trạng thái sản phẩm (active/inactive)
 * @access  Private (Admin)
 * @headers Authorization: Bearer <token>
 * @body    { "status": "inactive" }
 */
router.patch("/:productId/status", verifyToken, verifyRole([2,3]), productController.updateStatus);

/**
 * @route   PATCH /api/products/:productId/stock
 * @desc    Cập nhật số lượng tồn kho sản phẩm
 * @access  Private (Admin)
 * @headers Authorization: Bearer <token>
 * @body    { "quantity": 100 }
 */
router.patch("/:productId/stock", verifyToken, verifyRole([2,3]), productController.updateStock);

/**
 * @route   DELETE /api/products/:productId
 * @desc    Xóa sản phẩm (hard delete)
 * @access  Private (Admin)
 * @headers Authorization: Bearer <token>
 */
router.delete("/:productId", verifyToken, verifyRole([2,3]), productController.deleteProduct);

module.exports = router;
