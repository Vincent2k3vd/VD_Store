module.exports = (sequelize, DataTypes) => {
  const Variant = sequelize.define(
    "Variant",
    {
      variant_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      sku: {
        type: DataTypes.STRING(50),
        unique: "uniq_variants_sku",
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
    },
    {
      tableName: "variants",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      paranoid: true,
      underscored: true,
    }
  );

  Variant.associate = (models) => {
    Variant.belongsTo(models.Product, { foreignKey: "product_id", as: "product" });

    Variant.hasMany(models.Value, { foreignKey: "variant_id", as: "values" });
  };


  return Variant;
};
