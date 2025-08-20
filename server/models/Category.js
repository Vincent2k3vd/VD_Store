module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    category_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'category_id'
    },
    category_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: {
        name: 'unique_category_name',
        msg: 'Tên danh mục đã tồn tại'
      },
      validate: {
        notEmpty: { msg: 'Tên danh mục không được để trống' },
        len: { args: [2, 100], msg: 'Tên danh mục phải từ 2 đến 100 ký tự' }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    parentId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'parent_id',
      references: {
        model: 'categories',
        key: 'category_id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    }
  }, {
    tableName: 'categories',
    timestamps: true,
    paranoid: true,
    underscored: true,
    hooks: {
      beforeDestroy: () => {
        throw new Error('Không thể xóa danh mục!');
      },
      beforeBulkDestroy: () => {
        throw new Error('Không thể xóa danh mục!');
      }
    }
  });

  Category.associate = models => {
    Category.hasMany(models.Product, {
      foreignKey: 'category_id',
      as: 'products'
    });

    Category.hasMany(models.Category, {
      foreignKey: 'parent_id',
      as: 'subcategories'
    });
    Category.belongsTo(models.Category, {
      foreignKey: 'parent_id',
      as: 'parent'
    });
  };

  return Category;
};
