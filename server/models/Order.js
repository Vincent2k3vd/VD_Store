module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
      order_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'user_id'
        },
        validate: {
          notNull: { msg: 'Người đặt hàng không được để trống' },
          isInt: { msg: 'ID người đặt hàng phải là số nguyên' }
        }
      },
      total_amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          notNull: { msg: 'Tổng tiền không được để trống' },
          isDecimal: { msg: 'Tổng tiền phải là số thập phân hợp lệ' },
          min: { args: [0], msg: 'Tổng tiền không được âm' }
        }
      },
      status: {
        type: DataTypes.ENUM('pending', 'processing', 'completed', 'cancelled'),
        defaultValue: 'pending',
        validate: {
          isIn: {
            args: [['pending', 'processing', 'completed', 'cancelled']],
            msg: 'Trạng thái đơn hàng không hợp lệ'
          }
        }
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
      tableName: 'orders',
      timestamps: false
    }
  );

  // Quan hệ
  Order.associate = models => {
    Order.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'customer'
    });

    Order.belongsTo(models.OrderAddress, {
      foreignKey: 'order_address_id',
      as: 'order_address'
    });

    Order.hasMany(models.OrderItem, {
      foreignKey: 'order_id',
      as: 'order_items'
    });
  };

  return Order;
};
