module.exports = (sequelize, DataTypes) => {
  const OrderAddress = sequelize.define(
    'OrderAddress',
    {
      order_address_id: {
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
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      full_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      address_line: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      postal_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      country: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
      }
    },
    {
      tableName: 'order_addresses',
      timestamps: false,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  // Quan hệ
  OrderAddress.associate = models => {
    OrderAddress.belongsTo(models.Order, {
      foreignKey: 'order_id',
      as: 'order'
    });
  };

  return OrderAddress;
};
