module.exports = (sequelize, DataTypes) => {
  const Option = sequelize.define(
    "Option",
    {
      option_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      option_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
    },
    {
      tableName: "options",
      timestamps: false,
      underscored: true,
    }
  );

  Option.associate = (models) => {
    Option.hasMany(models.Value, { foreignKey: "option_id", as: "values" });
  };


  return Option;
};
