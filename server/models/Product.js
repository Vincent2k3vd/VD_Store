module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      product_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING(255),
        unique: "uniq_products_slug",
      },
      sku: {
        type: DataTypes.STRING(50),
        unique: "uniq_products_sku",
      },
      description: {
        type: DataTypes.TEXT,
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
        type: DataTypes.ENUM("active", "inactive", "out_of_stock"),
        defaultValue: "active",
      },
      is_new: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      saleoff: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      brand_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "products",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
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
            const randomCode = Math.random()
              .toString(36)
              .substring(2, 8)
              .toUpperCase();
            product.sku = `SKU-${randomCode}`;
          }
        },
      },
    }
  );

  Product.associate = (models) => {
    Product.belongsTo(models.Category, { foreignKey: "category_id", as: "category"});

    Product.belongsTo(models.Brand, { foreignKey: "brand_id", as: "brand"});

    Product.hasMany(models.OrderItem, { foreignKey: "product_id", as: "orderItems"});

    Product.hasMany(models.CartItem, { foreignKey: "product_id", as: "cartItems"});

    Product.hasMany(models.ProductImage, { foreignKey: "product_id", as: "productImages"});

    Product.hasMany(models.ProductSpecification, { foreignKey: "product_id", as: "productSpecifications"});
    
    Product.hasMany(models.Variant, { foreignKey: 'product_id', as: 'variants' });

    Product.hasMany(models.Review, { foreignKey: "product_id", as: "reviews" });
  };

  return Product;
};
