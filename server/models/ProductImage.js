module.exports = (sequelize, DataTypes) => {
  const ProductImage = sequelize.define(
    'ProductImage',
    {
      image_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'products',
          key: 'product_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        validate: {
          notNull: { msg: 'Mã sản phẩm không được để trống' },
          isInt: { msg: 'Mã sản phẩm phải là số nguyên' }
        }
      },
      image_url: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notNull: { msg: 'Đường dẫn ảnh không được để trống' },
          isUrl: { msg: 'Đường dẫn ảnh phải là URL hợp lệ' },
          len: {
            args: [5, 255],
            msg: 'Đường dẫn ảnh phải từ 5 đến 255 ký tự'
          }
        }
      },
      alt_text: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
          len: {
            args: [0, 255],
            msg: 'Mô tả ảnh (alt text) không được vượt quá 255 ký tự'
          }
        },
      },
      is_main: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        validate: {
          isIn: {
            args: [[true, false]],
            msg: 'Giá trị phải là true hoặc false'
          }
        },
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
      tableName: 'product_images',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  // Quan hệ
  ProductImage.associate = models => {
    ProductImage.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });
  };

  return ProductImage;
};
