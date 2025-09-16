module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment',
    {
      payment_id: {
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
      gateway: {
        type: DataTypes.ENUM('cash', 'vnpay', 'momo', 'zalopay', 'credit_card', 'bank_transfer', 'e_wallet'),
        allowNull: false,
        defaultValue: 'cash'
      },
      payment_method: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      payment_status: {
        type: DataTypes.ENUM('pending', 'completed', 'failed', 'refunded'),
        allowNull: false,
        defaultValue: 'pending',
      },
      txn_ref: { 
        type: DataTypes.STRING(100),
        allowNull: true,
        unique: true
      },
      transaction_id: { 
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      bank_code: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      provider_response: {
        type: DataTypes.JSON,
        allowNull: true
      },
      payment_date: {
        type: DataTypes.DATE,
        allowNull: true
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
      tableName: 'payments',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  Payment.associate = models => {
    Payment.belongsTo(models.Order, {foreignKey: 'order_id', as: 'order'});
  };

  return Payment;
};
