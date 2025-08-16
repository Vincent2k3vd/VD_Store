module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    'Payment',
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
        validate: {
          notNull: { msg: 'Mã đơn hàng không được để trống' },
          isInt: { msg: 'Mã đơn hàng phải là số nguyên' }
        }
      },
      payment_method: {
        type: DataTypes.ENUM('cash', 'credit_card', 'bank_transfer', 'e_wallet'),
        allowNull: false,
        validate: {
          notNull: { msg: 'Phương thức thanh toán không được để trống' },
          isIn: {
            args: [['cash', 'credit_card', 'bank_transfer', 'e_wallet']],
            msg: 'Phương thức thanh toán không hợp lệ'
          }
        },
        comment: 'cash = Tiền mặt, credit_card = Thẻ tín dụng, bank_transfer = Chuyển khoản ngân hàng, e_wallet = Ví điện tử'
      },
      amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          notNull: { msg: 'Số tiền thanh toán không được để trống' },
          isDecimal: { msg: 'Số tiền phải là số thập phân' },
          min: {
            args: [0],
            msg: 'Số tiền không được âm'
          }
        }
      },
      payment_status: {
        type: DataTypes.ENUM('pending', 'completed', 'failed', 'refunded'),
        allowNull: false,
        defaultValue: 'pending',
        validate: {
          notNull: { msg: 'Trạng thái thanh toán không được để trống' },
          isIn: {
            args: [['pending', 'completed', 'failed', 'refunded']],
            msg: 'Trạng thái thanh toán không hợp lệ'
          }
        },
        comment: 'pending = Chờ xử lý, completed = Hoàn tất, failed = Thất bại, refunded = Hoàn tiền'
      },
      transaction_id: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
          len: {
            args: [0, 100],
            msg: 'Mã giao dịch không được vượt quá 100 ký tự'
          }
        }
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

  // Quan hệ
  Payment.associate = models => {
    Payment.belongsTo(models.Order, {
      foreignKey: 'order_id',
      as: 'order'
    });
  };

  return Payment;
};
