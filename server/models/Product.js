const { ENUM } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
      product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      product_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notNull: { msg: 'Tên sản phẩm không được để trống' },
          notEmpty: { msg: 'Tên sản phẩm không được để trống' },
          len: { args: [2, 255], msg: 'Tên sản phẩm phải từ 2 đến 255 ký tự' }
        }
      },
      slug: {
        type: DataTypes.STRING(255),
        unique: true,
      },
      sku: {
        type: DataTypes.STRING(50),
        unique: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      price: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          notNull: { msg: 'Giá sản phẩm không được để trống' },
          isDecimal: { msg: 'Giá sản phẩm phải là số thập phân' },
          min: { args: [0], msg: 'Giá sản phẩm không được âm' }
        }
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
          notNull: { msg: 'Số lượng tồn kho không được để trống' },
          isInt: { msg: 'Số lượng tồn kho phải là số nguyên' },
          min: { args: [0], msg: 'Số lượng tồn kho không được âm' }
        }
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'out_of_stock'),
        defaultValue: 'active'
      },
      is_new: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      is_delete: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: 'Danh mục sản phẩm không được để trống' },
          isInt: { msg: 'Mã danh mục phải là số nguyên' },
          min: { args: [1], msg: 'Mã danh mục không hợp lệ' }
        }
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      }
    },
    {
      tableName: 'products',
      timestamps: false,
      hooks: {
        beforeValidate: (product) => {
          // Tạo slug từ product_name
          if (product.product_name) {
            product.slug = product.product_name
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)+/g, "");
          }

          // Tạo SKU ngẫu nhiên nếu chưa có
          if (!product.sku) {
            const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
            product.sku = `SKU-${randomCode}`;
          }
        }
      }
    }
  );

  // Quan hệ
  Product.associate = models => {
    Product.belongsTo(models.Category, {
      foreignKey: 'category_id',
      as: 'category'
    });

    Product.hasMany(models.OrderItem, {
      foreignKey: 'product_id',
      as: 'orderItems'
    });

    Product.belongsTo(models.Brand, {
      foreignKey: 'brand_id',
      as:'brand'
    })
  };

  return Product;
};
