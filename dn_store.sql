-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1:2123
-- Thời gian đã tạo: Th9 10, 2025 lúc 05:29 PM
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

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `brands`
--

CREATE TABLE `brands` (
  `brand_id` int(11) NOT NULL,
  `brand_name` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `is_delete` tinyint(1) DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `brands`
--

INSERT INTO `brands` (`brand_id`, `brand_name`, `description`, `is_delete`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Apple', 'Thương hiệu nổi tiếng với iPhone, iPad, MacBook', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(2, 'Samsung', 'Hãng điện tử hàng đầu Hàn Quốc', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(3, 'Xiaomi', 'Thương hiệu giá rẻ, cấu hình mạnh', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(4, 'Dell', 'Laptop bền bỉ cho công việc', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(5, 'Asus', 'Laptop gaming & văn phòng phổ biến', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(6, 'MSI', 'Laptop gaming hiệu năng cao', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(7, 'LG', 'Smart TV, màn hình OLED', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(8, 'Sony', 'TV cao cấp và màn hình chuyên nghiệp', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(9, 'JBL', 'Loa và tai nghe chất lượng cao', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL),
(10, 'Sony Audio', 'Tai nghe và loa nổi tiếng', 0, '2025-08-19 13:34:35', '2025-08-19 13:34:35', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `carts`
--

CREATE TABLE `carts` (
  `cart_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `carts`
--

INSERT INTO `carts` (`cart_id`, `user_id`, `quantity`, `created_at`, `updated_at`) VALUES
(2, 11, 4, '2025-09-10 21:48:41', '2025-09-10 22:16:23');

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
  `updated_at` datetime NOT NULL,
  `sku` varchar(225) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `cart_items`
--

INSERT INTO `cart_items` (`cart_item_id`, `cart_id`, `product_id`, `quantity`, `price`, `created_at`, `updated_at`, `sku`) VALUES
(3, 2, 1, 3, 32990000.00, '2025-09-10 21:48:41', '2025-09-10 22:16:23', 'IPH15PMAX-WHITE-512'),
(4, 2, 2, 1, 29990000.00, '2025-09-10 21:49:41', '2025-09-10 21:49:41', 'SGS23U-WHITE-512');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `category_id` int(11) NOT NULL,
  `category_name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `is_delete` tinyint(1) DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`category_id`, `category_name`, `description`, `parent_id`, `is_delete`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Công nghệ', 'Danh mục sản phẩm công nghệ', NULL, 0, '2025-08-19 13:20:01', '2025-08-20 20:20:16', NULL),
(2, 'Điện thoại', 'Các dòng smartphone mới nhất', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(3, 'Laptop', 'Máy tính xách tay cho học tập và làm việc', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(4, 'Máy tính bảng', 'Tablet đa năng', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(5, 'Phụ kiện', 'Ốp lưng, cáp sạc, tai nghe...', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(6, 'TV & Màn hình', 'Smart TV và màn hình máy tính', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(7, 'Âm thanh', 'Loa, tai nghe, micro...', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(8, 'Đồng hồ thông minh', 'Smartwatch, vòng đeo tay', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(9, 'Máy ảnh', 'Máy ảnh kỹ thuật số và phụ kiện', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(10, 'Thiết bị gia dụng', 'Robot hút bụi, máy lọc không khí', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(11, 'Gaming', 'Máy chơi game, tay cầm, gaming gear', 1, 0, '2025-08-19 13:20:01', '2025-08-19 13:20:01', NULL),
(12, 'Laptop Gaming', 'Laptop cấu hình cao cho chơi game', 3, 0, '2025-08-19 13:20:02', '2025-08-19 13:20:02', NULL),
(13, 'Laptop Văn phòng', 'Laptop mỏng nhẹ cho công việc', 3, 0, '2025-08-19 13:20:02', '2025-08-19 13:20:02', NULL),
(15, 'Loa Bluetooth', 'Loa di động kết nối không dây', 7, 0, '2025-08-19 13:20:02', '2025-08-19 13:20:02', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `options`
--

CREATE TABLE `options` (
  `option_id` int(11) NOT NULL,
  `option_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `options`
--

INSERT INTO `options` (`option_id`, `option_name`) VALUES
(1, 'Color'),
(2, 'RAM'),
(3, 'Storage'),
(4, 'Screen Size');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `option_values`
--

CREATE TABLE `option_values` (
  `value_id` int(11) NOT NULL,
  `option_id` int(11) NOT NULL,
  `value_name` varchar(100) NOT NULL,
  `variant_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `option_values`
--

INSERT INTO `option_values` (`value_id`, `option_id`, `value_name`, `variant_id`) VALUES
(1, 1, 'Black', 1),
(2, 3, '128GB', 1),
(3, 1, 'White', 2),
(4, 3, '512GB', 2),
(5, 1, 'Black', 3),
(6, 3, '128GB', 3),
(7, 1, 'White', 4),
(8, 3, '512GB', 4),
(9, 1, 'Black', 5),
(10, 3, '128GB', 5),
(11, 1, 'White', 6),
(12, 3, '512GB', 6),
(13, 1, 'Black', 7),
(14, 3, '128GB', 7),
(15, 1, 'White', 8),
(16, 3, '512GB', 8),
(17, 1, 'Black', 9),
(18, 3, '128GB', 9),
(19, 1, 'White', 10),
(20, 3, '512GB', 10),
(21, 1, 'Black', 11),
(22, 3, '128GB', 11),
(23, 1, 'White', 12),
(24, 3, '512GB', 12),
(25, 1, 'Black', 13),
(26, 3, '128GB', 13),
(27, 1, 'Black', 14),
(28, 3, '128GB', 14),
(29, 1, 'Black', 15),
(30, 3, '128GB', 15),
(31, 1, 'Black', 16),
(32, 3, '128GB', 16),
(33, 1, 'Black', 17),
(34, 3, '128GB', 17),
(35, 1, 'Black', 18),
(36, 3, '128GB', 18),
(37, 1, 'Black', 19),
(38, 3, '128GB', 19),
(39, 1, 'Black', 20),
(40, 3, '128GB', 20),
(41, 1, 'Black', 21),
(42, 3, '128GB', 21),
(43, 1, 'Black', 22),
(44, 3, '128GB', 22),
(45, 1, 'Black', 23),
(46, 3, '128GB', 23),
(47, 1, 'Black', 24),
(48, 3, '128GB', 24),
(49, 1, 'Black', 25),
(50, 3, '128GB', 25),
(51, 1, 'Black', 26),
(52, 3, '128GB', 26),
(53, 1, 'Black', 27),
(54, 3, '128GB', 27),
(55, 1, 'Black', 28),
(56, 3, '128GB', 28),
(57, 1, 'Black', 29),
(58, 3, '128GB', 29),
(59, 1, 'Black', 30),
(60, 3, '128GB', 30);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `order_address_id` int(11) DEFAULT NULL,
  `total_amount` decimal(15,2) NOT NULL,
  `status` enum('pending','processing','completed','cancelled') DEFAULT 'pending',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `shipping_id` int(11) DEFAULT NULL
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
  `country` varchar(100) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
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
  `status` enum('active','inactive','out_of_stock') DEFAULT 'active',
  `is_new` tinyint(1) DEFAULT 0,
  `saleoff` int(11) DEFAULT 0,
  `category_id` int(11) NOT NULL,
  `brand_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`product_id`, `product_name`, `slug`, `sku`, `description`, `price`, `stock`, `status`, `is_new`, `saleoff`, `category_id`, `brand_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'iPhone 15 Pro Max', 'iphone-15-pro-max', 'SKU-IPH15PMAX', 'Điện thoại flagship mới nhất của Apple', 32990000.00, 50, 'active', 1, 15, 2, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(2, 'Samsung Galaxy S25 Ultra', 'samsung-galaxy-s25-ultra', 'SKU-SGS25U', 'Flagship cao cấp của Samsung', 29990000.00, 40, 'active', 1, 0, 2, 2, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(3, 'Xiaomi 13 Ultra', 'xiaomi-13-ultra', 'SKU-XMI13U', 'Điện thoại cao cấp từ Xiaomi với camera Leica', 19990000.00, 35, 'active', 1, 0, 2, 3, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(4, 'MacBook Pro M2 Max', 'macbook-pro-m2-max', 'SKU-MBP2MAX', 'Laptop cao cấp Apple dành cho dân sáng tạo', 59990000.00, 20, 'active', 1, 0, 3, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(5, 'Dell XPS 15', 'dell-xps-15', 'SKU-DXPS15', 'Laptop cao cấp cho doanh nhân và sáng tạo', 45990000.00, 25, 'active', 0, 0, 3, 4, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(6, 'Asus ROG Strix G16', 'asus-rog-strix-g16', 'SKU-ROG16', 'Laptop gaming hiệu năng cao', 39990000.00, 30, 'active', 1, 0, 2, 5, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(7, 'MSI Raider GE78', 'msi-raider-ge78', 'SKU-MSI78', 'Laptop gaming siêu mạnh mẽ từ MSI', 42990000.00, 15, 'active', 1, 0, 2, 6, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(8, 'LG OLED C3 55 inch', 'lg-oled-c3-55', 'SKU-LGC355', 'Smart TV OLED thế hệ mới', 34990000.00, 18, 'active', 1, 0, 3, 7, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(9, 'Sony Bravia XR A95L', 'sony-bravia-xr-a95l', 'SKU-SNYA95L', 'Smart TV OLED cao cấp của Sony', 49990000.00, 12, 'active', 1, 0, 3, 8, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(10, 'iPad Pro M2 12.9', 'ipad-pro-m2-12-9', 'SKU-IPAD12M2', 'Máy tính bảng mạnh nhất của Apple', 28990000.00, 30, 'active', 1, 0, 4, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(11, 'Samsung Galaxy Tab S9 Ultra', 'samsung-galaxy-tab-s9-ultra', 'SKU-TABS9U', 'Máy tính bảng Android cao cấp', 25990000.00, 22, 'active', 1, 0, 4, 2, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(12, 'Xiaomi Pad 6 Pro', 'xiaomi-pad-6-pro', 'SKU-XPAD6P', 'Máy tính bảng hiệu năng mạnh, giá tốt', 9990000.00, 40, 'active', 1, 0, 4, 3, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(13, 'AirPods Pro 2', 'airpods-pro-2', 'SKU-APPRO2', 'Tai nghe true wireless cao cấp', 6490000.00, 60, 'active', 1, 0, 5, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(14, 'Samsung Galaxy Buds 2 Pro', 'samsung-galaxy-buds-2-pro', 'SKU-BUDS2P', 'Tai nghe không dây cao cấp của Samsung', 4990000.00, 55, 'active', 1, 0, 5, 2, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(15, 'JBL Charge 5', 'jbl-charge-5', 'SKU-JBLCH5', 'Loa Bluetooth di động chống nước', 3990000.00, 45, 'active', 1, 0, 6, 9, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(16, 'Sony WH-1000XM5', 'sony-wh-1000xm5', 'SKU-SNYXM5', 'Tai nghe chống ồn hàng đầu thị trường', 8990000.00, 35, 'active', 1, 0, 5, 10, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(17, 'MacBook Air M2', 'macbook-air-m2', 'SKU-MBAIRM2', 'Laptop mỏng nhẹ Apple', 26990000.00, 40, 'active', 1, 0, 2, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(18, 'Dell Inspiron 14', 'dell-inspiron-14', 'SKU-DINSP14', 'Laptop phổ thông cho học sinh sinh viên', 15990000.00, 50, 'active', 1, 0, 2, 4, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(19, 'Asus ZenBook 14', 'asus-zenbook-14', 'SKU-ZB14', 'Laptop văn phòng gọn nhẹ', 17990000.00, 40, 'active', 1, 0, 2, 5, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(20, 'MSI Modern 15', 'msi-modern-15', 'SKU-MSIM15', 'Laptop phổ thông cho văn phòng', 14990000.00, 45, 'active', 1, 0, 2, 6, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(21, 'LG Gram 16', 'lg-gram-16', 'SKU-LGGRAM16', 'Laptop siêu nhẹ và pin trâu', 29990000.00, 25, 'active', 1, 0, 2, 7, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(22, 'Sony Bravia X90K', 'sony-bravia-x90k', 'SKU-SNYX90K', 'TV LED cao cấp với HDR', 25990000.00, 15, 'active', 1, 0, 3, 8, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(23, 'iMac 24 inch M1', 'imac-24-inch-m1', 'SKU-IMAC24M1', 'Máy tính để bàn All-in-one', 34990000.00, 12, 'active', 1, 0, 2, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(24, 'Mac Studio M2 Ultra', 'mac-studio-m2-ultra', 'SKU-MSTUDIOM2U', 'Máy tính để bàn siêu mạnh cho chuyên nghiệp', 69990000.00, 8, 'active', 1, 0, 2, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(25, 'iPhone 14 Plus', 'iphone-14-plus', 'SKU-IPH14P', 'Phiên bản màn lớn của iPhone 14', 24990000.00, 40, 'active', 1, 0, 1, 1, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(26, 'Samsung Galaxy Z Fold 5', 'samsung-galaxy-z-fold-5', 'SKU-ZFOLD5', 'Điện thoại màn hình gập cao cấp', 43990000.00, 20, 'active', 1, 0, 1, 2, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(27, 'Samsung Galaxy Z Flip 5', 'samsung-galaxy-z-flip-5', 'SKU-ZFLIP5', 'Điện thoại gập gọn nhẹ', 25990000.00, 22, 'active', 1, 0, 1, 2, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(28, 'Xiaomi Redmi Note 12 Pro', 'xiaomi-redmi-note-12-pro', 'SKU-RD12PRO', 'Điện thoại tầm trung với camera tốt', 8990000.00, 70, 'active', 1, 0, 1, 3, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(29, 'Xiaomi 13T Pro', 'xiaomi-13t-pro', 'SKU-XM13TP', 'Điện thoại hiệu năng cao giá tốt', 15990000.00, 50, 'active', 1, 0, 1, 3, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL),
(30, 'JBL PartyBox 310', 'jbl-partybox-310', 'SKU-JBL310', 'Loa di động công suất lớn', 11990000.00, 18, 'active', 1, 0, 6, 9, '2025-09-09 17:17:45', '2025-09-09 17:17:45', NULL);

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

--
-- Đang đổ dữ liệu cho bảng `product_images`
--

INSERT INTO `product_images` (`image_id`, `product_id`, `image_url`, `alt_text`, `is_main`, `created_at`, `updated_at`) VALUES
(1, 1, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/imagesvd_store/iphone-15-pro-max_1.png', 'Ảnh chính sản phẩm 1', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(2, 1, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/imagesvd_store/iphone-15-prm_8.png', 'Ảnh phụ sản phẩm 1', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(3, 2, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/imagesvd_store/ss-s24-ultra_1.png', 'Ảnh chính sản phẩm 2', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(4, 2, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/samsung_galaxy_s24_ultra_2.png', 'Ảnh phụ sản phẩm 2', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(5, 2, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/samsung_galaxy_s24_ultra_3.png', 'Ảnh phụ sản phẩm 2', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(6, 2, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/samsung_galaxy_s24_ultra_4.png', 'Ảnh phụ sản phẩm 2', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(7, 2, 'https://vd-store-s3.s3.ap-southeast-1.amazonaws.com/samsung_galaxy_s24_ultra_5.png', 'Ảnh phụ sản phẩm 2', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(8, 4, 'https://example.com/images/product4-1.jpg', 'Ảnh phụ sản phẩm 4', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(9, 4, 'https://example.com/images/product4-2.jpg', 'Ảnh phụ sản phẩm 4', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(10, 5, 'https://example.com/images/product5-main.jpg', 'Ảnh chính sản phẩm 5', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(11, 6, 'https://example.com/images/product6-main.jpg', 'Ảnh chính sản phẩm 6', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(12, 6, 'https://example.com/images/product6-1.jpg', 'Ảnh phụ sản phẩm 6', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(13, 7, 'https://example.com/images/product7-main.jpg', 'Ảnh chính sản phẩm 7', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(14, 8, 'https://example.com/images/product8-main.jpg', 'Ảnh chính sản phẩm 8', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(15, 8, 'https://example.com/images/product8-1.jpg', 'Ảnh phụ sản phẩm 8', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(16, 9, 'https://imgs.search.brave.com/mClL_rCXs2GONIZ77RLrmAn1rYRZCrmu8-ZSNf-RJDk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hbWF0/ZXVycGhvdG9ncmFw/aGVyLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvc2l0ZXMvNy8y/MDI1LzAyL1NhbXN1/bmdfR2FsYXh5X1My/NVVsdHJhX0FteURh/dmllc19Qcm9kdWN0/XzAxLm', 'Ảnh chính sản phẩm 9', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(17, 10, 'https://example.com/images/product10-main.jpg', 'Ảnh chính sản phẩm 10', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(18, 10, 'https://example.com/images/product10-1.jpg', 'Ảnh phụ sản phẩm 10', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(19, 11, 'https://example.com/images/product11-main.jpg', 'Ảnh chính sản phẩm 11', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(20, 12, 'https://example.com/images/product12-main.jpg', 'Ảnh chính sản phẩm 12', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(21, 12, 'https://example.com/images/product12-1.jpg', 'Ảnh phụ sản phẩm 12', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(22, 13, 'https://example.com/images/product13-main.jpg', 'Ảnh chính sản phẩm 13', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(23, 14, 'https://example.com/images/product14-main.jpg', 'Ảnh chính sản phẩm 14', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(24, 14, 'https://example.com/images/product14-1.jpg', 'Ảnh phụ sản phẩm 14', 0, '2025-09-07 20:29:38', '2025-09-07 20:29:38'),
(25, 15, 'https://example.com/images/product15-main.jpg', 'Ảnh chính sản phẩm 15', 1, '2025-09-07 20:29:38', '2025-09-07 20:29:38');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_specifications`
--

CREATE TABLE `product_specifications` (
  `spec_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `key` varchar(100) NOT NULL,
  `value` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `product_specifications`
--

INSERT INTO `product_specifications` (`spec_id`, `product_id`, `key`, `value`, `created_at`, `updated_at`) VALUES
(1, 1, 'Màn hình', '6.7 inch OLED', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(2, 1, 'Chip', 'Apple A17 Pro', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(3, 1, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(4, 1, 'Bộ nhớ', '256GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(5, 2, 'Màn hình', '6.8 inch AMOLED 120Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(6, 2, 'Chip', 'Snapdragon 8 Gen 2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(7, 2, 'RAM', '12GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(8, 2, 'Bộ nhớ', '256GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(9, 3, 'Màn hình', '6.73 inch AMOLED', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(10, 3, 'Chip', 'Snapdragon 8 Gen 2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(11, 3, 'Camera', 'Leica Quad 50MP', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(12, 3, 'Pin', '5000mAh', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(13, 4, 'Màn hình', '16 inch Liquid Retina XDR', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(14, 4, 'Chip', 'Apple M2 Max', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(15, 4, 'RAM', '32GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(16, 4, 'SSD', '1TB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(17, 5, 'Màn hình', '15.6 inch OLED 3.5K', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(18, 5, 'CPU', 'Intel Core i7-13700H', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(19, 5, 'RAM', '16GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(20, 5, 'SSD', '512GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(21, 6, 'Màn hình', '16 inch FHD 165Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(22, 6, 'CPU', 'Intel Core i9-13980HX', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(23, 6, 'RAM', '32GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(24, 6, 'GPU', 'RTX 4070', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(25, 7, 'Màn hình', '17 inch QHD 240Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(26, 7, 'CPU', 'Intel Core i9-13980HX', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(27, 7, 'RAM', '32GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(28, 7, 'GPU', 'RTX 4080', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(29, 8, 'Kích thước', '55 inch', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(30, 8, 'Công nghệ', 'OLED Evo', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(31, 8, 'Độ phân giải', '4K UHD', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(32, 9, 'Kích thước', '65 inch', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(33, 9, 'Công nghệ', 'QD-OLED', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(34, 9, 'Âm thanh', 'Acoustic Surface Audio+', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(35, 10, 'Màn hình', '12.9 inch Liquid Retina XDR', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(36, 10, 'Chip', 'Apple M2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(37, 10, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(38, 10, 'Bộ nhớ', '256GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(39, 11, 'Màn hình', '14.6 inch AMOLED', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(40, 11, 'Chip', 'Snapdragon 8 Gen 2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(41, 11, 'RAM', '12GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(42, 11, 'Pin', '11200mAh', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(43, 12, 'Màn hình', '11 inch 144Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(44, 12, 'Chip', 'Snapdragon 8+ Gen 1', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(45, 12, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(46, 12, 'Pin', '8600mAh', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(47, 13, 'Loại', 'Tai nghe True Wireless', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(48, 13, 'Chống ồn', 'ANC', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(49, 13, 'Pin', '6h nghe nhạc', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(50, 14, 'Loại', 'Tai nghe True Wireless', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(51, 14, 'Chống ồn', 'ANC', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(52, 14, 'Pin', '5h nghe nhạc', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(53, 15, 'Loại', 'Loa Bluetooth', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(54, 15, 'Chống nước', 'IP67', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(55, 15, 'Pin', '20h phát nhạc', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(56, 16, 'Loại', 'Tai nghe Over-Ear', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(57, 16, 'Chống ồn', 'ANC', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(58, 16, 'Pin', '30h sử dụng', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(59, 17, 'Màn hình', '13.6 inch Liquid Retina', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(60, 17, 'Chip', 'Apple M2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(61, 17, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(62, 17, 'SSD', '512GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(63, 18, 'Màn hình', '14 inch FHD', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(64, 18, 'CPU', 'Intel Core i5-1235U', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(65, 18, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(66, 18, 'SSD', '512GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(67, 19, 'Màn hình', '14 inch OLED 2.8K', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(68, 19, 'CPU', 'AMD Ryzen 7 7730U', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(69, 19, 'RAM', '16GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(70, 19, 'SSD', '1TB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(71, 20, 'Màn hình', '15.6 inch FHD', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(72, 20, 'CPU', 'Intel Core i5-1235U', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(73, 20, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(74, 20, 'SSD', '512GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(75, 21, 'Màn hình', '16 inch WQXGA', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(76, 21, 'CPU', 'Intel Core i7-1360P', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(77, 21, 'RAM', '16GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(78, 21, 'SSD', '1TB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(79, 22, 'Kích thước', '65 inch', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(80, 22, 'Công nghệ', 'Full Array LED', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(81, 22, 'Độ phân giải', '4K HDR', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(82, 23, 'Màn hình', '24 inch 4.5K Retina', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(83, 23, 'Chip', 'Apple M1', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(84, 23, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(85, 23, 'SSD', '512GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(86, 24, 'Chip', 'Apple M2 Ultra', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(87, 24, 'RAM', '64GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(88, 24, 'SSD', '2TB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(89, 25, 'Màn hình', '6.7 inch OLED', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(90, 25, 'Chip', 'Apple A15 Bionic', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(91, 25, 'RAM', '6GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(92, 25, 'Bộ nhớ', '128GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(93, 26, 'Màn hình', '7.6 inch AMOLED 120Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(94, 26, 'Chip', 'Snapdragon 8 Gen 2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(95, 26, 'RAM', '12GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(96, 26, 'Bộ nhớ', '512GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(97, 27, 'Màn hình', '6.7 inch AMOLED 120Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(98, 27, 'Chip', 'Snapdragon 8 Gen 2', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(99, 27, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(100, 27, 'Bộ nhớ', '256GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(101, 28, 'Màn hình', '6.67 inch AMOLED 120Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(102, 28, 'Chip', 'MediaTek Dimensity 1080', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(103, 28, 'RAM', '8GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(104, 28, 'Pin', '5000mAh', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(105, 29, 'Màn hình', '6.67 inch AMOLED 144Hz', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(106, 29, 'Chip', 'MediaTek Dimensity 9200+', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(107, 29, 'RAM', '12GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(108, 29, 'Bộ nhớ', '256GB', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(109, 30, 'Loại', 'Loa di động công suất lớn', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(110, 30, 'Công suất', '240W RMS', '2025-09-09 18:00:36', '2025-09-09 18:00:36'),
(111, 30, 'Pin', '18h phát nhạc', '2025-09-09 18:00:36', '2025-09-09 18:00:36');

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

--
-- Đang đổ dữ liệu cho bảng `reviews`
--

INSERT INTO `reviews` (`review_id`, `product_id`, `user_id`, `rating`, `comment`, `created_at`, `updated_at`) VALUES
(1, 1, 2, 5, 'iPhone 15 Pro Max quá mượt, camera chụp đỉnh', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(2, 1, 5, 4, 'Máy đẹp, pin hơi yếu khi chơi game nặng', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(3, 2, 3, 5, 'Samsung S23 Ultra màn hình tuyệt vời, zoom 100x bá đạo', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(4, 3, 1, 4, 'Xiaomi 13 Ultra giá hợp lý, camera Leica chất lượng', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(5, 4, 4, 5, 'MacBook Pro M2 Max render video nhanh khủng khiếp', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(6, 4, 6, 5, 'Thiết kế sang, pin khoẻ, xứng đáng đầu tư', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(7, 5, 7, 4, 'Dell XPS 15 build chắc chắn, bàn phím gõ sướng', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(8, 6, 8, 5, 'Asus ROG Strix chơi game mượt max setting', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(9, 7, 9, 4, 'MSI Raider mạnh nhưng hơi nóng khi chơi lâu', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(10, 8, 2, 5, 'LG OLED C3 màu sắc đẹp, xem phim cực đã', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(11, 9, 3, 5, 'Sony Bravia A95L chất lượng hình ảnh top đầu', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(12, 9, 6, 5, 'Âm thanh loa TV rất hay, đáng tiền', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(13, 10, 1, 5, 'iPad Pro M2 thay laptop luôn được', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(14, 11, 5, 4, 'Galaxy Tab S9 Ultra màn hình lớn, bút S-pen mượt', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(15, 12, 7, 4, 'Xiaomi Pad 6 Pro giá rẻ mà cấu hình mạnh', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(16, 13, 8, 5, 'AirPods Pro 2 chống ồn cực tốt', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(17, 13, 2, 4, 'Âm thanh hay nhưng pin chưa quá trâu', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(18, 14, 9, 5, 'Galaxy Buds 2 Pro kết nối ổn định, âm thanh chi tiết', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(19, 15, 1, 4, 'JBL Charge 5 bass mạnh, chống nước tốt', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(20, 16, 10, 5, 'Sony WH-1000XM5 chống ồn tốt nhất hiện nay', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(21, 17, 4, 5, 'MacBook Air M2 quá nhẹ, hiệu năng ổn', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(22, 18, 3, 4, 'Dell Inspiron phù hợp học online, giá hợp lý', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(23, 19, 5, 5, 'Asus ZenBook mỏng nhẹ, pin lâu', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(24, 20, 6, 4, 'MSI Modern 15 văn phòng ổn, màn hình đẹp', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(25, 21, 7, 5, 'LG Gram siêu nhẹ, mang đi làm rất tiện', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(26, 22, 8, 4, 'Sony X90K xem phim HDR đẹp, loa hơi thường', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(27, 23, 9, 5, 'iMac M1 thiết kế đẹp, hiệu năng tốt', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(28, 24, 10, 5, 'Mac Studio M2 Ultra quá khủng, dân pro rất cần', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(29, 25, 2, 4, 'iPhone 14 Plus màn lớn sướng, nhưng hơi nặng', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(30, 26, 4, 5, 'Z Fold 5 trải nghiệm đa nhiệm tuyệt vời', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(31, 27, 6, 4, 'Z Flip 5 gập nhỏ gọn, camera ổn', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(32, 28, 3, 5, 'Redmi Note 12 Pro giá tốt, chụp ảnh đẹp', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(33, 29, 5, 4, 'Xiaomi 13T Pro hiệu năng ổn, pin khá', '2025-09-09 20:59:15', '2025-09-09 20:59:15'),
(34, 30, 8, 5, 'JBL PartyBox 310 cực to, hợp tiệc tùng', '2025-09-09 20:59:15', '2025-09-09 20:59:15');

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
(1, 'customer', 'Khách hàng mua sản phẩm', '2025-08-29 17:29:36', '2025-08-29 17:29:36'),
(2, 'admin', 'Quản trị hệ thống', '2025-08-29 17:29:36', '2025-08-29 17:29:36'),
(3, 'staff', 'Nhân viên xử lý đơn hàng', '2025-08-29 17:29:36', '2025-08-29 17:29:36');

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
  `password_hash` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `role_id` int(11) NOT NULL DEFAULT 1,
  `verify` tinyint(1) DEFAULT 0,
  `token_hash` varchar(255) DEFAULT NULL,
  `last_login_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`user_id`, `username`, `email`, `password_hash`, `phone`, `avatar`, `dob`, `role_id`, `verify`, `token_hash`, `last_login_at`, `created_at`, `updated_at`) VALUES
(1, 'nguyenvana', 'nguyenvana@example.com', 'hashed_password', '0912345678', 'avatar1.png', '1995-05-20', 2, 1, NULL, '2025-09-01 10:00:00', '2025-09-01 10:00:00', '2025-09-01 10:00:00'),
(2, 'tranthib', 'tranthib@example.com', 'hashed_password', '0987654321', 'avatar2.png', '1998-07-15', 2, 1, NULL, '2025-09-02 09:30:00', '2025-09-02 09:30:00', '2025-09-02 09:30:00'),
(3, 'lehoangc', 'lehoangc@example.com', 'hashed_password', '0933334444', 'avatar3.png', '1990-12-05', 2, 1, NULL, '2025-09-03 14:20:00', '2025-09-03 14:20:00', '2025-09-03 14:20:00'),
(4, 'phamthid', 'phamthid@example.com', 'hashed_password', '0971112222', 'avatar4.png', '1997-03-11', 2, 1, NULL, '2025-09-04 08:45:00', '2025-09-04 08:45:00', '2025-09-04 08:45:00'),
(5, 'votran', 'votran@example.com', 'hashed_password', '0925556666', 'avatar5.png', '2000-01-25', 2, 1, NULL, '2025-09-05 16:00:00', '2025-09-05 16:00:00', '2025-09-05 16:00:00'),
(6, 'dangminhf', 'dangminhf@example.com', 'hashed_password', '0947778888', 'avatar6.png', '1994-09-30', 2, 1, NULL, '2025-09-06 11:10:00', '2025-09-06 11:10:00', '2025-09-06 11:10:00'),
(7, 'buiduch', 'buiduch@example.com', 'hashed_password', '0901119999', 'avatar7.png', '1988-06-18', 2, 1, NULL, '2025-09-07 19:25:00', '2025-09-07 19:25:00', '2025-09-07 19:25:00'),
(8, 'nguyenthii', 'nguyenthii@example.com', 'hashed_password', '0964445555', 'avatar8.png', '1996-02-10', 2, 1, NULL, '2025-09-08 13:40:00', '2025-09-08 13:40:00', '2025-09-08 13:40:00'),
(9, 'phamthanhj', 'phamthanhj@example.com', 'hashed_password', '0911223344', 'avatar9.png', '1992-11-12', 2, 1, NULL, '2025-09-09 07:50:00', '2025-09-09 07:50:00', '2025-09-09 07:50:00'),
(10, 'tranquock', 'tranquock@example.com', 'hashed_password', '0938889999', 'avatar10.png', '1985-04-02', 2, 1, NULL, '2025-09-09 18:30:00', '2025-09-09 18:30:00', '2025-09-09 18:30:00'),
(11, 'Van Du (Vincent)', 'vandu030221@gmail.com', NULL, NULL, 'https://lh3.googleusercontent.com/a/ACg8ocJBqvupylt3hr22Bb-mgxZ99ttMgAGXk_SyA5lqN3UWmqKuO6Q=s96-c', NULL, 1, 1, NULL, '2025-09-10 21:09:05', '2025-09-10 19:49:03', '2025-09-10 21:09:05');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `values`
--

CREATE TABLE `values` (
  `value_id` int(11) NOT NULL,
  `option_id` int(11) NOT NULL,
  `value_name` varchar(100) NOT NULL,
  `variant_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `values`
--

INSERT INTO `values` (`value_id`, `option_id`, `value_name`, `variant_id`) VALUES
(1, 1, 'Black', 1),
(2, 2, '256GB', 1),
(3, 1, 'White', 2),
(4, 2, '512GB', 2),
(5, 1, 'Black', 3),
(6, 2, '256GB', 3),
(7, 1, 'White', 4),
(8, 2, '512GB', 4),
(9, 1, 'Black', 5),
(10, 2, '256GB', 5),
(11, 1, 'White', 6),
(12, 2, '512GB', 6),
(13, 1, 'Black', 7),
(14, 2, '256GB', 7),
(15, 1, 'White', 8),
(16, 2, '512GB', 8),
(17, 1, 'Black', 9),
(18, 2, '256GB', 9),
(19, 1, 'White', 10),
(20, 2, '512GB', 10),
(21, 1, 'Black', 11),
(22, 2, '256GB', 11),
(23, 1, 'White', 12),
(24, 2, '512GB', 12),
(25, 1, 'Black', 13),
(26, 2, '256GB', 13),
(27, 1, 'White', 14),
(28, 2, '512GB', 14),
(29, 1, 'Black', 15),
(30, 2, '256GB', 15),
(31, 1, 'White', 16),
(32, 2, '512GB', 16),
(33, 1, 'Black', 17),
(34, 2, '256GB', 17),
(35, 1, 'White', 18),
(36, 2, '512GB', 18),
(37, 1, 'Black', 19),
(38, 2, '256GB', 19),
(39, 1, 'White', 20),
(40, 2, '512GB', 20),
(41, 1, 'Black', 21),
(42, 2, '256GB', 21),
(43, 1, 'White', 22),
(44, 2, '512GB', 22),
(45, 1, 'Black', 23),
(46, 2, '256GB', 23),
(47, 1, 'White', 24),
(48, 2, '512GB', 24),
(49, 1, 'Black', 25),
(50, 2, '256GB', 25),
(51, 1, 'White', 26),
(52, 2, '512GB', 26),
(53, 1, 'Black', 27),
(54, 2, '256GB', 27),
(55, 1, 'White', 28),
(56, 2, '512GB', 28),
(57, 1, 'Black', 29),
(58, 2, '256GB', 29),
(59, 1, 'White', 30),
(60, 2, '512GB', 30),
(61, 1, 'Black', 31),
(62, 2, '256GB', 31),
(63, 1, 'White', 32),
(64, 2, '512GB', 32),
(65, 1, 'Black', 33),
(66, 2, '256GB', 33),
(67, 1, 'White', 34),
(68, 2, '512GB', 34),
(69, 1, 'Black', 35),
(70, 2, '256GB', 35),
(71, 1, 'White', 36),
(72, 2, '512GB', 36),
(73, 1, 'Black', 37),
(74, 2, '256GB', 37),
(75, 1, 'White', 38),
(76, 2, '512GB', 38),
(77, 1, 'Black', 39),
(78, 2, '256GB', 39),
(79, 1, 'White', 40),
(80, 2, '512GB', 40),
(81, 1, 'Black', 41),
(82, 2, '256GB', 41),
(83, 1, 'White', 42),
(84, 2, '512GB', 42),
(85, 1, 'Black', 43),
(86, 2, '256GB', 43),
(87, 1, 'White', 44),
(88, 2, '512GB', 44),
(89, 1, 'Black', 45),
(90, 2, '256GB', 45),
(91, 1, 'White', 46),
(92, 2, '512GB', 46),
(93, 1, 'Black', 47),
(94, 2, '256GB', 47),
(95, 1, 'White', 48),
(96, 2, '512GB', 48),
(97, 1, 'Black', 49),
(98, 2, '256GB', 49),
(99, 1, 'White', 50),
(100, 2, '512GB', 50),
(101, 1, 'Black', 51),
(102, 2, '256GB', 51),
(103, 1, 'White', 52),
(104, 2, '512GB', 52),
(105, 1, 'Black', 53),
(106, 2, '256GB', 53),
(107, 1, 'White', 54),
(108, 2, '512GB', 54),
(109, 1, 'Black', 55),
(110, 2, '256GB', 55),
(111, 1, 'White', 56),
(112, 2, '512GB', 56),
(113, 1, 'Black', 57),
(114, 2, '256GB', 57),
(115, 1, 'White', 58),
(116, 2, '512GB', 58),
(117, 1, 'Black', 59),
(118, 2, '256GB', 59),
(119, 1, 'White', 60),
(120, 2, '512GB', 60);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `variants`
--

CREATE TABLE `variants` (
  `variant_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `sku` varchar(50) DEFAULT NULL,
  `price` decimal(15,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `status` enum('active','inactive','out_of_stock') DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `variants`
--

INSERT INTO `variants` (`variant_id`, `product_id`, `sku`, `price`, `stock`, `status`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'IPH15PMAX-BLACK-256', 32990000.00, 30, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(2, 1, 'IPH15PMAX-WHITE-512', 37990000.00, 20, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(3, 2, 'SGS23U-BLACK-256', 29990000.00, 25, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(4, 2, 'SGS23U-WHITE-512', 34990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(5, 3, 'XM13PRO-BLACK-256', 18990000.00, 28, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(6, 3, 'XM13PRO-WHITE-512', 23990000.00, 22, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(7, 4, 'MBPM2-BLACK-256', 45990000.00, 40, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(8, 4, 'MBPM2-WHITE-512', 50990000.00, 25, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(9, 5, 'DXPS15-BLACK-256', 38990000.00, 22, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(10, 5, 'DXPS15-WHITE-512', 43990000.00, 16, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(11, 6, 'ASUSROG-BLACK-256', 32990000.00, 26, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(12, 6, 'ASUSROG-WHITE-512', 37990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(13, 7, 'MSIGF65-BLACK-256', 27990000.00, 33, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(14, 7, 'MSIGF65-WHITE-512', 32990000.00, 21, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(15, 8, 'LG55OLED-BLACK-256', 24990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(16, 8, 'LG55OLED-WHITE-512', 29990000.00, 12, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(17, 9, 'SONYBRAVIA-BLACK-256', 30990000.00, 15, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(18, 9, 'SONYBRAVIA-WHITE-512', 35990000.00, 10, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(19, 10, 'JBLCH5-BLACK-256', 4990000.00, 40, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(20, 10, 'JBLCH5-WHITE-512', 9990000.00, 35, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(21, 11, 'WH1000XM5-BLACK-256', 7990000.00, 32, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(22, 11, 'WH1000XM5-WHITE-512', 12990000.00, 20, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(23, 12, 'IPADPROM2-BLACK-256', 27990000.00, 24, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(24, 12, 'IPADPROM2-WHITE-512', 32990000.00, 16, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(25, 13, 'AWULTRA-BLACK-256', 18990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(26, 13, 'AWULTRA-WHITE-512', 23990000.00, 15, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(27, 14, 'XMPAD6-BLACK-256', 8990000.00, 27, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(28, 14, 'XMPAD6-WHITE-512', 13990000.00, 20, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(29, 15, 'ZFOLD5-BLACK-256', 40990000.00, 22, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(30, 15, 'ZFOLD5-WHITE-512', 45990000.00, 14, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(31, 16, 'RAZERB15-BLACK-256', 49990000.00, 12, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(32, 16, 'RAZERB15-WHITE-512', 54990000.00, 9, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(33, 17, 'BOSEQC45-BLACK-256', 7990000.00, 30, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(34, 17, 'BOSEQC45-WHITE-512', 12990000.00, 22, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(35, 18, 'KINDLEPW-BLACK-256', 3990000.00, 28, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(36, 18, 'KINDLEPW-WHITE-512', 8990000.00, 20, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(37, 19, 'GOPRO11-BLACK-256', 12990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(38, 19, 'GOPRO11-WHITE-512', 17990000.00, 15, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(39, 20, 'DJIM3PRO-BLACK-256', 22990000.00, 16, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(40, 20, 'DJIM3PRO-WHITE-512', 27990000.00, 12, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(41, 21, 'LOGMX3S-BLACK-256', 2990000.00, 40, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(42, 21, 'LOGMX3S-WHITE-512', 7990000.00, 35, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(43, 22, 'RZRDA3-BLACK-256', 2490000.00, 38, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(44, 22, 'RZRDA3-WHITE-512', 7490000.00, 30, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(45, 23, 'CSK95-BLACK-256', 4990000.00, 25, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(46, 23, 'CSK95-WHITE-512', 9990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(47, 24, 'HXCL2-BLACK-256', 2990000.00, 32, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(48, 24, 'HXCL2-WHITE-512', 7990000.00, 20, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(49, 25, 'ACERN5-BLACK-256', 19990000.00, 24, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(50, 25, 'ACERN5-WHITE-512', 24990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(51, 26, 'LENLEG5-BLACK-256', 23990000.00, 22, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(52, 26, 'LENLEG5-WHITE-512', 28990000.00, 15, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(53, 27, 'HPOMEN16-BLACK-256', 25990000.00, 20, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(54, 27, 'HPOMEN16-WHITE-512', 30990000.00, 14, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(55, 28, 'GBYAERO16-BLACK-256', 27990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(56, 28, 'GBYAERO16-WHITE-512', 32990000.00, 12, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(57, 29, 'HWMATEXPRO-BLACK-256', 32990000.00, 16, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(58, 29, 'HWMATEXPRO-WHITE-512', 37990000.00, 12, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(59, 30, 'PIXEL8PRO-BLACK-256', 22990000.00, 22, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL),
(60, 30, 'PIXEL8PRO-WHITE-512', 27990000.00, 18, 'active', '2025-09-09 20:28:34', '2025-09-09 20:28:34', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `variant_option`
--

CREATE TABLE `variant_option` (
  `id` int(11) NOT NULL,
  `variant_id` int(11) NOT NULL,
  `value_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `variant_option`
--

INSERT INTO `variant_option` (`id`, `variant_id`, `value_id`) VALUES
(1, 1, 1),
(2, 1, 2),
(3, 2, 3),
(4, 2, 4),
(5, 3, 5),
(6, 3, 6),
(7, 4, 7),
(8, 4, 8),
(9, 5, 9),
(10, 5, 10),
(11, 6, 11),
(12, 6, 12),
(13, 7, 13),
(14, 7, 14),
(15, 8, 15),
(16, 8, 16),
(17, 9, 17),
(18, 9, 18),
(19, 10, 19),
(20, 10, 20),
(21, 11, 21),
(22, 11, 22),
(23, 12, 23),
(24, 12, 24),
(25, 13, 25),
(26, 13, 26),
(27, 14, 27),
(28, 14, 28),
(29, 15, 29),
(30, 15, 30),
(31, 16, 31),
(32, 16, 32),
(33, 17, 33),
(34, 17, 34),
(35, 18, 35),
(36, 18, 36),
(37, 19, 37),
(38, 19, 38),
(39, 20, 39),
(40, 20, 40),
(41, 21, 41),
(42, 21, 42),
(43, 22, 43),
(44, 22, 44),
(45, 23, 45),
(46, 23, 46),
(47, 24, 47),
(48, 24, 48),
(49, 25, 49),
(50, 25, 50),
(51, 26, 51),
(52, 26, 52),
(53, 27, 53),
(54, 27, 54),
(55, 28, 55),
(56, 28, 56),
(57, 29, 57),
(58, 29, 58),
(59, 30, 59),
(60, 30, 60),
(61, 31, 61),
(62, 31, 62),
(63, 32, 63),
(64, 32, 64),
(65, 33, 65),
(66, 33, 66),
(67, 34, 67),
(68, 34, 68),
(69, 35, 69),
(70, 35, 70),
(71, 36, 71),
(72, 36, 72),
(73, 37, 73),
(74, 37, 74),
(75, 38, 75),
(76, 38, 76),
(77, 39, 77),
(78, 39, 78),
(79, 40, 79),
(80, 40, 80),
(81, 41, 81),
(82, 41, 82),
(83, 42, 83),
(84, 42, 84),
(85, 43, 85),
(86, 43, 86),
(87, 44, 87),
(88, 44, 88),
(89, 45, 89),
(90, 45, 90),
(91, 46, 91),
(92, 46, 92),
(93, 47, 93),
(94, 47, 94),
(95, 48, 95),
(96, 48, 96),
(97, 49, 97),
(98, 49, 98),
(99, 50, 99),
(100, 50, 100),
(101, 51, 101),
(102, 51, 102),
(103, 52, 103),
(104, 52, 104),
(105, 53, 105),
(106, 53, 106),
(107, 54, 107),
(108, 54, 108),
(109, 55, 109),
(110, 55, 110),
(111, 56, 111),
(112, 56, 112),
(113, 57, 113),
(114, 57, 114),
(115, 58, 115),
(116, 58, 116),
(117, 59, 117),
(118, 59, 118),
(119, 60, 119),
(120, 60, 120);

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
  ADD KEY `user_id` (`user_id`);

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
-- Chỉ mục cho bảng `options`
--
ALTER TABLE `options`
  ADD PRIMARY KEY (`option_id`);

--
-- Chỉ mục cho bảng `option_values`
--
ALTER TABLE `option_values`
  ADD PRIMARY KEY (`value_id`),
  ADD KEY `option_id` (`option_id`),
  ADD KEY `variant_id` (`variant_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `order_address_id` (`order_address_id`),
  ADD KEY `shipping_id` (`shipping_id`);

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
  ADD UNIQUE KEY `uniq_products_slug` (`slug`),
  ADD UNIQUE KEY `uniq_products_sku` (`sku`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `brand_id` (`brand_id`);

--
-- Chỉ mục cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`image_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `product_specifications`
--
ALTER TABLE `product_specifications`
  ADD PRIMARY KEY (`spec_id`),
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
  ADD PRIMARY KEY (`role_id`);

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
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `email_2` (`email`),
  ADD UNIQUE KEY `email_3` (`email`),
  ADD UNIQUE KEY `email_4` (`email`),
  ADD UNIQUE KEY `email_5` (`email`),
  ADD UNIQUE KEY `email_6` (`email`),
  ADD UNIQUE KEY `email_7` (`email`),
  ADD UNIQUE KEY `email_8` (`email`),
  ADD UNIQUE KEY `email_9` (`email`),
  ADD UNIQUE KEY `email_10` (`email`),
  ADD UNIQUE KEY `email_11` (`email`),
  ADD UNIQUE KEY `email_12` (`email`),
  ADD UNIQUE KEY `email_13` (`email`),
  ADD UNIQUE KEY `email_14` (`email`),
  ADD UNIQUE KEY `email_15` (`email`),
  ADD UNIQUE KEY `email_16` (`email`),
  ADD UNIQUE KEY `email_17` (`email`),
  ADD UNIQUE KEY `email_18` (`email`),
  ADD UNIQUE KEY `email_19` (`email`),
  ADD UNIQUE KEY `email_20` (`email`),
  ADD UNIQUE KEY `email_21` (`email`),
  ADD UNIQUE KEY `email_22` (`email`),
  ADD UNIQUE KEY `email_23` (`email`),
  ADD UNIQUE KEY `email_24` (`email`),
  ADD UNIQUE KEY `email_25` (`email`),
  ADD UNIQUE KEY `email_26` (`email`),
  ADD UNIQUE KEY `email_27` (`email`),
  ADD UNIQUE KEY `email_28` (`email`),
  ADD UNIQUE KEY `email_29` (`email`),
  ADD UNIQUE KEY `email_30` (`email`),
  ADD UNIQUE KEY `email_31` (`email`),
  ADD UNIQUE KEY `email_32` (`email`),
  ADD UNIQUE KEY `email_33` (`email`),
  ADD UNIQUE KEY `email_34` (`email`),
  ADD UNIQUE KEY `email_35` (`email`),
  ADD UNIQUE KEY `email_36` (`email`),
  ADD KEY `role_id` (`role_id`);

--
-- Chỉ mục cho bảng `values`
--
ALTER TABLE `values`
  ADD PRIMARY KEY (`value_id`),
  ADD KEY `option_id` (`option_id`),
  ADD KEY `variant_id` (`variant_id`);

--
-- Chỉ mục cho bảng `variants`
--
ALTER TABLE `variants`
  ADD PRIMARY KEY (`variant_id`),
  ADD UNIQUE KEY `uniq_variants_sku` (`sku`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `variant_option`
--
ALTER TABLE `variant_option`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `addresses`
--
ALTER TABLE `addresses`
  MODIFY `address_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `brands`
--
ALTER TABLE `brands`
  MODIFY `brand_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `carts`
--
ALTER TABLE `carts`
  MODIFY `cart_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `cart_item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `category_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT cho bảng `options`
--
ALTER TABLE `options`
  MODIFY `option_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `option_values`
--
ALTER TABLE `option_values`
  MODIFY `value_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `order_addresses`
--
ALTER TABLE `order_addresses`
  MODIFY `order_address_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `order_item_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `payments`
--
ALTER TABLE `payments`
  MODIFY `payment_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT cho bảng `product_images`
--
ALTER TABLE `product_images`
  MODIFY `image_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT cho bảng `product_specifications`
--
ALTER TABLE `product_specifications`
  MODIFY `spec_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=112;

--
-- AUTO_INCREMENT cho bảng `refreshtokens`
--
ALTER TABLE `refreshtokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `review_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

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
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `values`
--
ALTER TABLE `values`
  MODIFY `value_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=121;

--
-- AUTO_INCREMENT cho bảng `variants`
--
ALTER TABLE `variants`
  MODIFY `variant_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT cho bảng `variant_option`
--
ALTER TABLE `variant_option`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=121;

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
  ADD CONSTRAINT `carts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `cart_items_ibfk_69` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`cart_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `cart_items_ibfk_70` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `categories_ibfk_1` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`category_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `option_values`
--
ALTER TABLE `option_values`
  ADD CONSTRAINT `option_values_ibfk_47` FOREIGN KEY (`option_id`) REFERENCES `options` (`option_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `option_values_ibfk_48` FOREIGN KEY (`variant_id`) REFERENCES `variants` (`variant_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_103` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE NO ACTION ON UPDATE CASCADE,
  ADD CONSTRAINT `orders_ibfk_104` FOREIGN KEY (`order_address_id`) REFERENCES `order_addresses` (`order_address_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `orders_ibfk_105` FOREIGN KEY (`shipping_id`) REFERENCES `shippings` (`shipping_id`) ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `order_addresses`
--
ALTER TABLE `order_addresses`
  ADD CONSTRAINT `order_addresses_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_69` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_70` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_69` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `products_ibfk_70` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`brand_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `product_specifications`
--
ALTER TABLE `product_specifications`
  ADD CONSTRAINT `product_specifications_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `refreshtokens`
--
ALTER TABLE `refreshtokens`
  ADD CONSTRAINT `refreshtokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_69` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_70` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `values`
--
ALTER TABLE `values`
  ADD CONSTRAINT `values_ibfk_1` FOREIGN KEY (`option_id`) REFERENCES `options` (`option_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `values_ibfk_2` FOREIGN KEY (`variant_id`) REFERENCES `variants` (`variant_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `variants`
--
ALTER TABLE `variants`
  ADD CONSTRAINT `variants_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
