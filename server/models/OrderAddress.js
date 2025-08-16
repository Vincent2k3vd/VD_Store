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
        validate: {
          notNull: { msg: 'Mã đơn hàng không được để trống' },
          isInt: { msg: 'Mã đơn hàng phải là số nguyên' }
        }
      },
      full_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Họ tên không được để trống' },
          notEmpty: { msg: 'Họ tên không được để trống' },
          len: {
            args: [2, 100],
            msg: 'Họ tên phải từ 2 đến 100 ký tự'
          }
        }
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          notNull: { msg: 'Số điện thoại không được để trống' },
          notEmpty: { msg: 'Số điện thoại không được để trống' },
          is: {
            args: /^[0-9]{8,20}$/,
            msg: 'Số điện thoại phải chỉ chứa số và từ 8 đến 20 ký tự'
          }
        }
      },
      address_line: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notNull: { msg: 'Địa chỉ không được để trống' },
          notEmpty: { msg: 'Địa chỉ không được để trống' }
        }
      },
      city: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Thành phố không được để trống' },
          notEmpty: { msg: 'Thành phố không được để trống' }
        }
      },
      postal_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: {
            args: /^[0-9]{4,10}$/,
            msg: 'Mã bưu điện phải từ 4 đến 10 chữ số'
          }
        }
      },
      country: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Quốc gia không được để trống' },
          notEmpty: { msg: 'Quốc gia không được để trống' }
        }
      }
    },
    {
      tableName: 'order_addresses',
      timestamps: false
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
