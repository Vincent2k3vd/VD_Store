module.exports = (sequelize, DataTypes) => {
  const Value = sequelize.define(
    "Value",
    {
      value_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      option_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      value_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
    },
    {
      tableName: "option_values",
      timestamps: false,
      underscored: true,
    }
  );

  Value.associate = (models) => {
    Value.belongsTo(models.Option, { foreignKey: "option_id", as: "option" });
    
    Value.belongsTo(models.Variant, { foreignKey: "variant_id", as: "variant" });
  };


  return Value;
};
