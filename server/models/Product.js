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
      },
      slug: {
        type: DataTypes.STRING(255),
        unique: {
          name: "uniq_products_slug"
        },
      },
      sku: {
        type: DataTypes.STRING(50),
        unique: {
          name: "uniq_products_sku"
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      price: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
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
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      }
    },
    {
      tableName: 'products',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      paranoid: true,
      underscored: true,
      hooks: {
        beforeValidate: (product) => {
          if (product.product_name) {
            product.slug = product.product_name
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)+/g, "");
          }

          if (!product.sku) {
            const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
            product.sku = `SKU-${randomCode}`;
          }
        }
      }
    }
  );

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
      as: 'brand'
    });

    Product.hasMany(models.CartItem, {
      foreignKey: 'product_id',
      as: 'cartItems'
    });
  };


  return Product;
};
