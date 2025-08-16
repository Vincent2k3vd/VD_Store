module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
      category_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: {
          name: 'unique_category_name',
          msg: 'Tên danh mục đã tồn tại'
        },
        validate: {
          notNull: { msg: 'Tên danh mục không được để trống' },
          notEmpty: { msg: 'Tên danh mục không được để trống' },
          len: { args: [2, 100], msg: 'Tên danh mục phải từ 2 đến 100 ký tự' }
        }
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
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
      tableName: 'categories',
      timestamps: false
    }
  );

  // Quan hệ
  Category.associate = models => {
    Category.hasMany(models.Product, {
      foreignKey: 'category_id',
      as: 'products'
    });
  };

  return Category;
};
