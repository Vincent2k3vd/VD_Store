module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define('CartItem', {
      cart_item_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      cart_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'carts',
          key: 'cart_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        validate: {
          notNull: { msg: 'Mã giỏ hàng không được để trống' },
          isInt: { msg: 'Mã giỏ hàng phải là số nguyên' }
        }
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
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        validate: {
          notNull: { msg: 'Số lượng không được để trống' },
          isInt: { msg: 'Số lượng phải là số nguyên' },
          min: {
            args: [1],
            msg: 'Số lượng tối thiểu là 1'
          }
        }
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          notNull: { msg: 'Giá sản phẩm không được để trống' },
          isDecimal: { msg: 'Giá sản phẩm phải là số thập phân' },
          min: {
            args: [0],
            msg: 'Giá sản phẩm không được âm'
          }
        }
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
      tableName: 'cart_items',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  // Quan hệ
  CartItem.associate = models => {
    CartItem.belongsTo(models.Cart, {
      foreignKey: 'cart_id',
      as: 'cart'
    });
    CartItem.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });
  };

  return CartItem;
};
