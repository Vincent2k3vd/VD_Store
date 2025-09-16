module.exports = (sequelize, DataTypes) => {
  const VariantOption = sequelize.define(
    "VariantOption",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      variant_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      value_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "variant_option",
      timestamps: false,
      underscored: true,
    }
  );

  return VariantOption;
};
