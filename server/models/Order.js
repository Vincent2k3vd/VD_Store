module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
      order_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      order_address_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      total_amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('pending', 'processing', 'completed', 'cancelled'),
        defaultValue: 'pending',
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
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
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
