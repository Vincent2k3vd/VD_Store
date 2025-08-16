module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define('OrderItem', {
      order_item_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'orders',
          key: 'order_id'
        },
        validate: {
          notNull: { msg: 'Mã đơn hàng không được để trống' },
          isInt: { msg: 'Mã đơn hàng phải là số nguyên' }
        }
      },
      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'products',
          key: 'product_id'
        },
        validate: {
          notNull: { msg: 'Mã sản phẩm không được để trống' },
          isInt: { msg: 'Mã sản phẩm phải là số nguyên' }
        }
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: 'Số lượng không được để trống' },
          isInt: { msg: 'Số lượng phải là số nguyên' },
          min: { args: [1], msg: 'Số lượng tối thiểu là 1' }
        }
      },
      price: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          notNull: { msg: 'Giá sản phẩm không được để trống' },
          isDecimal: { msg: 'Giá sản phẩm phải là số thập phân hợp lệ' },
          min: { args: [0], msg: 'Giá sản phẩm không được âm' }
        }
      }
    },
    {
      tableName: 'order_items',
      timestamps: false
    }
  );

  // Quan hệ
  OrderItem.associate = models => {
    OrderItem.belongsTo(models.Order, {
      foreignKey: 'order_id',
      as: 'order'
    });

    OrderItem.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });
  };

  return OrderItem;
};
