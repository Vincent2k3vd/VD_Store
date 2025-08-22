-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1:2123
-- Thời gian đã tạo: Th8 20, 2025 lúc 05:15 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `dn_store`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `addresses`
--

CREATE TABLE `addresses` (
  `address_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `street` varchar(255) NOT NULL,
  `ward` varchar(100) NOT NULL,
  `district` varchar(100) NOT NULL,
  `province` varchar(100) NOT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `is_default` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `addresses`
--

INSERT INTO `addresses` (`address_id`, `user_id`, `full_name`, `phone_number`, `street`, `ward`, `district`, `province`, `postal_code`, `is_default`, `created_at`, `updated_at`) VALUES
(1, 11, 'Văn Dự', '033945501', '456 Nguyễn Huệ', 'Bến Nghé', 'Quận 1', 'HCM', NULL, 0, '2025-08-20 17:03:21', '2025-08-20 18:56:37'),
(2, 11, 'Văn Dự 2', '0939210223', '456 Nguyễn Huệ', 'Bến Nghé', 'Quận 1', 'HCM', NULL, 0, '2025-08-20 17:07:14', '2025-08-20 18:56:37');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `brands`
--

CREATE TABLE `brands` (
  `brand_id` int(11) NOT NULL,
  `brand_name` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `is_delete` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `brands`
--

INSERT INTO `brands` (`brand_id`, `brand_name`, `description`, `deleted_at`, `created_at`, `updated_at`, `is_delete`) VALUES
(1, 'Apple', 'Thương hiệu nổi tiếng với iPhone, iPad, MacBook', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(2, 'Samsung', 'Hãng điện tử hàng đầu Hàn Quốc', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(3, 'Xiaomi', 'Thương hiệu giá rẻ, cấu hình mạnh', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(4, 'Dell', 'Laptop bền bỉ cho công việc', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(5, 'Asus', 'Laptop gaming & văn phòng phổ biến', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(6, 'MSI', 'Laptop gaming hiệu năng cao', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(7, 'LG', 'Smart TV, màn hình OLED', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(8, 'Sony', 'TV cao cấp và màn hình chuyên nghiệp', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(9, 'JBL', 'Loa và tai nghe chất lượng cao', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0),
(10, 'Sony Audio', 'Tai nghe và loa nổi tiếng', NULL, '2025-08-19 13:34:35', '2025-08-19 13:34:35', 0);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `carts`
--

CREATE TABLE `carts` (
  `cart_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_items`
--

CREATE TABLE `cart_items` (
  `cart_item_id` int(11) NOT NULL,
  `cart_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `category_id` int(11) NOT NULL,
  `category_name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `is_delete` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`category_id`, `category_name`, `description`, `parent_id`, `created_at`, `updated_at`, `deleted_at`, `is_delete`) VALUES
(1, 'Công nghệ', 'Danh mục sản phẩm công nghệ', NULL, '2025-08-19 13:20:01', '2025-08-20 20:20:16', NULL, 0),
(2, 'Điện thoại', 'Các dòng smartphone mới nhất', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(3, 'Laptop', 'Máy tính xách tay cho học tập và làm việc', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(4, 'Máy tính bảng', 'Tablet đa năng', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(5, 'Phụ kiện', 'Ốp lưng, cáp sạc, tai nghe...', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(6, 'TV & Màn hình', 'Smart TV và màn hình máy tính', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(7, 'Âm thanh', 'Loa, tai nghe, micro...', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(8, 'Đồng hồ thông minh', 'Smartwatch, vòng đeo tay', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(9, 'Máy ảnh', 'Máy ảnh kỹ thuật số và phụ kiện', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(10, 'Thiết bị gia dụng', 'Robot hút bụi, máy lọc không khí', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(11, 'Gaming', 'Máy chơi game, tay cầm, gaming gear', 1, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL, 0),
(12, 'Laptop Gaming', 'Laptop cấu hình cao cho chơi game', 3, '2025-08-19 13:20:02', '2025-08-19 13:20:02', NULL, 0),
(13, 'Laptop Văn phòng', 'Laptop mỏng nhẹ cho công việc', 3, '2025-08-19 13:20:02', '2025-08-19 13:20:02', NULL, 0),
(15, 'Loa Bluetooth', 'Loa di động kết nối không dây', 7, '2025-08-19 13:20:02', '2025-08-19 13:20:02', NULL, 0);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total_amount` decimal(15,2) NOT NULL,
  `status` enum('pending','processing','completed','cancelled') DEFAULT 'pending',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `address_id` int(11) DEFAULT NULL,
  `shipping_id` int(11) DEFAULT NULL,
  `order_address_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_addresses`
--

CREATE TABLE `order_addresses` (
  `order_address_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `address_line` varchar(255) NOT NULL,
  `city` varchar(100) NOT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `country` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `order_item_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `payments`
--

CREATE TABLE `payments` (
  `payment_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `payment_method` enum('cash','credit_card','bank_transfer','e_wallet') NOT NULL,
  `amount` decimal(15,2) NOT NULL,
  `payment_status` enum('pending','completed','failed','refunded') NOT NULL DEFAULT 'pending',
  `transaction_id` varchar(100) DEFAULT NULL,
  `payment_date` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `sku` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(15,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `category_id` int(11) NOT NULL,
  `brand_id` int(11) DEFAULT NULL,
  `status` enum('active','inactive','out_of_stock') DEFAULT 'active',
  `is_new` tinyint(1) DEFAULT 0,
  `is_delete` tinyint(1) DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`product_id`, `product_name`, `slug`, `sku`, `description`, `price`, `stock`, `category_id`, `brand_id`, `status`, `is_new`, `is_delete`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'iPhone 15 Pro Max', 'iphone-15-pro-max', 'IP15PM-001', 'Flagship Apple 2025', 33990000.00, 50, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(2, 'iPhone 15 Pro', 'iphone-15-pro', 'IP15P-002', 'Apple cao cấp 2025', 29990000.00, 40, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(3, 'iPhone 15', 'iphone-15', 'IP15-003', 'Apple dòng thường 2025', 22990000.00, 60, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(4, 'Samsung Galaxy S25 Ultra', 'samsung-galaxy-s25-ultra', 'SSS25U-004', 'Flagship Samsung 2025', 31990000.00, 45, 1, 2, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(5, 'Samsung Galaxy S25', 'samsung-galaxy-s25', 'SSS25-005', 'Samsung cao cấp 2025', 25990000.00, 55, 1, 2, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(6, 'Samsung Galaxy Z Fold 7', 'samsung-galaxy-z-fold-7', 'SSF7-006', 'Điện thoại gập Samsung', 45990000.00, 20, 1, 2, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(7, 'MacBook Pro 16 M3', 'macbook-pro-16-m3', 'MBP16M3-007', 'Laptop Apple cao cấp', 59990000.00, 30, 2, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(8, 'MacBook Air 15 M3', 'macbook-air-15-m3', 'MBA15M3-008', 'Laptop Apple mỏng nhẹ', 34990000.00, 35, 2, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(9, 'Dell XPS 15 2025', 'dell-xps-15-2025', 'DXPS15-009', 'Laptop cao cấp Dell', 42990000.00, 25, 2, 3, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(10, 'Dell Inspiron 14', 'dell-inspiron-14', 'DIN14-010', 'Laptop phổ thông Dell', 18990000.00, 70, 2, 3, 'active', 0, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(11, 'iPad Pro 13 M3', 'ipad-pro-13-m3', 'IPAD13M3-011', 'Tablet Apple cao cấp', 28990000.00, 40, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(12, 'iPad Air 11', 'ipad-air-11', 'IPADA11-012', 'Tablet Apple tầm trung', 17990000.00, 60, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(13, 'Apple Watch Ultra 3', 'apple-watch-ultra-3', 'AWU3-013', 'Đồng hồ thông minh Apple', 21990000.00, 80, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(14, 'AirPods Pro 3', 'airpods-pro-3', 'APP3-015', 'Tai nghe không dây Apple', 7990000.00, 200, 1, 1, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(15, 'Galaxy Buds 4 Pro', 'galaxy-buds-4-pro', 'GB4P-016', 'Tai nghe Samsung cao cấp', 5990000.00, 180, 1, 2, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(16, 'Dell G15 Gaming', 'dell-g15-gaming', 'DG15-017', 'Laptop Gaming Dell', 25990000.00, 40, 2, 3, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(17, 'Dell Alienware X17', 'alienware-x17', 'AWX17-018', 'Laptop Gaming cao cấp Dell', 69990000.00, 15, 2, 3, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(18, 'Samsung Galaxy Tab S10', 'samsung-galaxy-tab-s10', 'SGTS10-019', 'Tablet Samsung cao cấp', 22990000.00, 50, 1, 2, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(19, 'Samsung Galaxy Book 5', 'samsung-galaxy-book-5', 'SGB5-020', 'Laptop Samsung 2025', 30990000.00, 25, 2, 2, 'active', 1, 0, '2025-08-20 20:51:45', '2025-08-20 20:51:45', NULL),
(20, 'Apple Watch Series 10', 'apple-watch-series-10', 'AWS10-014', 'Đồng hồ Apple phổ thông', 12990000.00, 0, 1, 1, 'active', 1, 1, '2025-08-20 20:51:45', '2025-08-20 20:58:11', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_images`
--

CREATE TABLE `product_images` (
  `image_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `alt_text` varchar(255) DEFAULT NULL,
  `is_main` tinyint(1) DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `refreshtokens`
--

CREATE TABLE `refreshtokens` (
  `id` int(11) NOT NULL,
  `token` text NOT NULL,
  `userAgent` varchar(255) DEFAULT NULL,
  `ipAddress` varchar(255) DEFAULT NULL,
  `expireAt` datetime NOT NULL,
  `user_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `refreshtokens`
--

INSERT INTO `refreshtokens` (`id`, `token`, `userAgent`, `ipAddress`, `expireAt`, `user_id`) VALUES
(8, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2Nzk0NjQsImV4cCI6MTc1NjI4NDI2NH0._igyAhx4ENYidUc7Xs8X_ggNYw9Kve0Tr3-ei-dZIGw', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 15:44:24', 11),
(9, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2ODA3NTMsImV4cCI6MTc1NjI4NTU1M30.pUk1wPyten9vJQoysGwsFleX1g1b2Eklj9mzpQTn5kY', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 16:05:53', 11),
(10, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2ODIyNjAsImV4cCI6MTc1NjI4NzA2MH0.ZrVlrSk9qoz7CtCtu234jbsYXu6-ckKL_XIbnmjgdz4', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 16:31:00', 11),
(11, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2ODM0MzEsImV4cCI6MTc1NjI4ODIzMX0.7_HmlcDYwNVu6ZwL8mK_y1TAgHzBT1ZyMtBO_iGpr4A', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 16:50:31', 11),
(12, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2ODQzOTEsImV4cCI6MTc1NjI4OTE5MX0.-yOrxZy0iGTz2Ii2UX2PDgEvT0-ZUcxyarvNGb-IpmQ', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 17:06:31', 11),
(13, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2ODQ0MTYsImV4cCI6MTc1NjI4OTIxNn0.ywFlonFpB8gZNKdkZaUCI318aLKGS9DouCtkOp66o_g', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 17:06:56', 11),
(14, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2ODQ0NDksImV4cCI6MTc1NjI4OTI0OX0.GKo4YsDCG-dJ_cr8-P3harpBo1e2ET3x-7POaZpDgyk', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 17:07:29', 11),
(15, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2OTA5NDAsImV4cCI6MTc1NjI5NTc0MH0.Od5HHfLRaBVYWBhD4JPfad_Ip4qEK9T8ChfZP4pLUAU', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 18:55:40', 11),
(16, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2OTM3NzUsImV4cCI6MTc1NjI5ODU3NX0.TyMWojtiZB29eUfLimI2eou1OLJDszwKY_WE9zt9kPY', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 19:42:55', 11),
(17, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2OTQ5MzgsImV4cCI6MTc1NjI5OTczOH0.92d0XqKR0QxtAwc7bO1cD_3Lklh0sOYOlEoD4qBsYw8', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 20:02:18', 11),
(18, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2OTUwNjMsImV4cCI6MTc1NjI5OTg2M30.x1EYAc05xp6jKxWybpWsPE_mr4ryD4ir3WTU2-v52cU', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 20:04:23', 11),
(19, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2OTUxNTUsImV4cCI6MTc1NjI5OTk1NX0.haiRFezgmHCZ2n_lATr3UQ7sC154AAg2TgFblniLyU8', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 20:05:55', 11),
(20, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU2OTgyNzMsImV4cCI6MTc1NjMwMzA3M30.WjnYGDgfR3k3jjLxDPNXAFRCK4bO6gBpXCq6wLgterU', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 20:57:53', 11),
(21, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjExLCJpYXQiOjE3NTU3MDE1MzYsImV4cCI6MTc1NjMwNjMzNn0.DQNXr4jaOOybdqB8extivGIl7Q9704Eu7rHrpWMUDZ0', 'PostmanRuntime/7.45.0', '::1', '2025-08-27 21:52:16', 11);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reviews`
--

CREATE TABLE `reviews` (
  `review_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `comment` text DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `roles`
--

CREATE TABLE `roles` (
  `role_id` int(11) NOT NULL,
  `role_name` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `roles`
--

INSERT INTO `roles` (`role_id`, `role_name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'customer', 'Khách hàng mua sản phẩm', '2025-08-19 13:17:51', '2025-08-19 13:17:59'),
(2, 'admin', 'Quản trị hệ thống', '2025-08-19 13:18:01', '2025-08-19 13:18:03'),
(3, 'staff', 'Nhân viên xử lý đơn hàng', '2025-08-19 13:18:04', '2025-08-19 13:18:05');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `shippings`
--

CREATE TABLE `shippings` (
  `shipping_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `estimated_days` int(11) NOT NULL,
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `role_id` int(11) NOT NULL DEFAULT 1,
  `verify` tinyint(1) DEFAULT 0,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `last_login_at` datetime DEFAULT NULL,
  `token_hash` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`user_id`, `username`, `email`, `password_hash`, `phone`, `avatar`, `dob`, `role_id`, `verify`, `created_at`, `updated_at`, `last_login_at`, `token_hash`) VALUES
(1, 'vinhnguyen', 'vinh.nguyen@example.com', 'hashed_password1', '0901111222', '/avatars/user1.png', '1995-03-15', 2, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(2, 'hoangtran', 'hoang.tran@example.com', 'hashed_password2', '0902222333', '/avatars/user2.png', '1998-07-20', 1, 0, '2025-08-20 12:45:39', '2025-08-20 16:08:08', NULL, NULL),
(3, 'minhpham', 'minh.pham@example.com', 'hashed_password3', '0903333444', '/avatars/user3.png', '1992-12-05', 2, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(4, 'thanhle', 'thanh.le@example.com', 'hashed_password4', '0904444555', '/avatars/user4.png', '1990-09-10', 1, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(5, 'huongdao', 'huong.dao@example.com', 'hashed_password5', '0905555666', '/avatars/user5.png', '1999-04-22', 2, 0, '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL, NULL),
(6, 'anhvo', 'anh.vo@example.com', 'hashed_password6', '0906666777', '/avatars/user6.png', '1996-11-30', 2, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(7, 'tuannguyen', 'tuan.nguyen@example.com', 'hashed_password7', '0907777888', '/avatars/user7.png', '1994-01-25', 2, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(8, 'lanpham', 'lan.pham@example.com', 'hashed_password8', '0908888999', '/avatars/user8.png', '1997-05-17', 2, 0, '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL, NULL),
(9, 'trangnguyen', 'trang.nguyen@example.com', 'hashed_password9', '0909999000', '/avatars/user9.png', '1993-02-08', 2, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(10, 'quangle', 'quang.le@example.com', 'hashed_password10', '0910000111', '/avatars/user10.png', '1991-08-12', 1, 1, '2025-08-20 12:45:39', '2025-08-20 12:45:39', '2025-08-20 12:45:39', NULL),
(11, 'Vincent', 'vandu030221@gmail.com', '$2b$12$UcbitZBj1Zsd4CQ8LUeTx.KSseLG5uOdxH.999wHHTK69e6AmjGLm', '0339455501', 'http://localhost:2003/uploads/guest-1755682333089.jpg', '2003-02-21', 2, 1, '2025-08-20 12:45:48', '2025-08-20 16:41:30', '2025-08-20 21:52:16', NULL);

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `addresses`
--
ALTER TABLE `addresses`
  ADD PRIMARY KEY (`address_id`),
  ADD KEY `addresses_user_id` (`user_id`),
  ADD KEY `addresses_is_default` (`is_default`);

--
-- Chỉ mục cho bảng `brands`
--
ALTER TABLE `brands`
  ADD PRIMARY KEY (`brand_id`),
  ADD UNIQUE KEY `unique_brand_name` (`brand_name`);

--
-- Chỉ mục cho bảng `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`cart_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`cart_item_id`),
  ADD KEY `cart_id` (`cart_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`category_id`),
  ADD UNIQUE KEY `unique_category_name` (`category_name`),
  ADD KEY `parent_id` (`parent_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `address_id` (`address_id`),
  ADD KEY `shipping_id` (`shipping_id`),
  ADD KEY `order_address_id` (`order_address_id`);

--
-- Chỉ mục cho bảng `order_addresses`
--
ALTER TABLE `order_addresses`
  ADD PRIMARY KEY (`order_address_id`),
  ADD KEY `order_id` (`order_id`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`order_item_id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`payment_id`),
  ADD KEY `order_id` (`order_id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`),
  ADD UNIQUE KEY `sku` (`sku`),
  ADD UNIQUE KEY `slug_2` (`slug`),
  ADD UNIQUE KEY `slug_5` (`slug`),
  ADD UNIQUE KEY `sku_6` (`sku`),
  ADD UNIQUE KEY `sku_7` (`sku`),
  ADD UNIQUE KEY `sku_9` (`sku`),
  ADD UNIQUE KEY `sku_10` (`sku`),
  ADD UNIQUE KEY `sku_11` (`sku`),
  ADD UNIQUE KEY `sku_12` (`sku`),
  ADD UNIQUE KEY `sku_13` (`sku`),
  ADD UNIQUE KEY `slug_31` (`slug`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD UNIQUE KEY `sku_14` (`sku`),
  ADD UNIQUE KEY `sku_15` (`sku`),
  ADD UNIQUE KEY `slug_8` (`slug`),
  ADD UNIQUE KEY `sku_16` (`sku`),
  ADD UNIQUE KEY `sku_17` (`sku`),
  ADD UNIQUE KEY `sku_18` (`sku`),
  ADD UNIQUE KEY `slug_32` (`slug`),
  ADD UNIQUE KEY `sku_19` (`sku`),
  ADD UNIQUE KEY `slug_33` (`slug`),
  ADD UNIQUE KEY `sku_20` (`sku`),
  ADD UNIQUE KEY `slug_34` (`slug`),
  ADD UNIQUE KEY `sku_21` (`sku`),
  ADD UNIQUE KEY `slug_35` (`slug`),
  ADD UNIQUE KEY `sku_22` (`sku`),
  ADD UNIQUE KEY `slug_36` (`slug`),
  ADD UNIQUE KEY `sku_23` (`sku`),
  ADD UNIQUE KEY `slug_37` (`slug`),
  ADD UNIQUE KEY `sku_24` (`sku`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `brand_id` (`brand_id`);

--
-- Chỉ mục cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`image_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `refreshtokens`
--
ALTER TABLE `refreshtokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`review_id`),
  ADD KEY `reviews_product_id` (`product_id`),
  ADD KEY `reviews_user_id` (`user_id`);

--
-- Chỉ mục cho bảng `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`role_id`),
  ADD UNIQUE KEY `roles_role_name_unique` (`role_name`);

--
-- Chỉ mục cho bảng `shippings`
--
ALTER TABLE `shippings`
  ADD PRIMARY KEY (`shipping_id`),
  ADD UNIQUE KEY `shippings_name` (`name`),
  ADD KEY `shippings_status` (`status`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `role_id` (`role_id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `addresses`
--
ALTER TABLE `addresses`
  MODIFY `address_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT cho bảng `brands`
--
ALTER TABLE `brands`
  MODIFY `brand_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `carts`
--
ALTER TABLE `carts`
  MODIFY `cart_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `cart_item_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `category_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `order_addresses`
--
ALTER TABLE `order_addresses`
  MODIFY `order_address_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `order_item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `payments`
--
ALTER TABLE `payments`
  MODIFY `payment_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT cho bảng `product_images`
--
ALTER TABLE `product_images`
  MODIFY `image_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `refreshtokens`
--
ALTER TABLE `refreshtokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `review_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `roles`
--
ALTER TABLE `roles`
  MODIFY `role_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT cho bảng `shippings`
--
ALTER TABLE `shippings`
  MODIFY `shipping_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `addresses`
--
ALTER TABLE `addresses`
  ADD CONSTRAINT `addresses_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `carts_ibfk_153` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `carts_ibfk_154` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `cart_items_ibfk_153` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`cart_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `cart_items_ibfk_154` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `categories_ibfk_1` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`category_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_290` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE NO ACTION ON UPDATE CASCADE,
  ADD CONSTRAINT `orders_ibfk_291` FOREIGN KEY (`address_id`) REFERENCES `addresses` (`address_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `orders_ibfk_292` FOREIGN KEY (`shipping_id`) REFERENCES `shippings` (`shipping_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `orders_ibfk_293` FOREIGN KEY (`order_address_id`) REFERENCES `order_addresses` (`order_address_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `order_addresses`
--
ALTER TABLE `order_addresses`
  ADD CONSTRAINT `order_addresses_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_153` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_154` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_141` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `products_ibfk_142` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`brand_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `refreshtokens`
--
ALTER TABLE `refreshtokens`
  ADD CONSTRAINT `refreshtokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_137` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_138` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
