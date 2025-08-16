module.exports = (sequelize, DataTypes) => {
  const Address = sequelize.define(
    'Address',
    {
      address_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'user_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        validate: {
          notNull: { msg: 'ID người dùng không được bỏ trống' },
          isInt: { msg: 'ID người dùng phải là số nguyên' },
        },
      },
      full_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Họ và tên không được bỏ trống' },
          notEmpty: { msg: 'Họ và tên không được để trống' },
          len: {
            args: [2, 100],
            msg: 'Họ và tên phải từ 2 đến 100 ký tự',
          },
        },
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          notNull: { msg: 'Số điện thoại không được bỏ trống' },
          notEmpty: { msg: 'Số điện thoại không được để trống' },
          is: {
            args: /^[0-9]{9,15}$/,
            msg: 'Số điện thoại phải từ 9 đến 15 chữ số',
          },
        },
      },
      street: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notNull: { msg: 'Địa chỉ chi tiết không được bỏ trống' },
          notEmpty: { msg: 'Địa chỉ chi tiết không được để trống' },
        },
      },
      ward: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Phường/Xã không được bỏ trống' },
          notEmpty: { msg: 'Phường/Xã không được để trống' },
        },
      },
      district: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Quận/Huyện không được bỏ trống' },
          notEmpty: { msg: 'Quận/Huyện không được để trống' },
        },
      },
      province: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Tỉnh/Thành phố không được bỏ trống' },
          notEmpty: { msg: 'Tỉnh/Thành phố không được để trống' },
        },
      },
      postal_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: {
            args: /^[0-9]{4,10}$/,
            msg: 'Mã bưu chính phải từ 4 đến 10 chữ số',
          },
        },
      },
      is_default: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      tableName: 'addresses',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        { fields: ['user_id'] },
        { fields: ['is_default'] },
      ],
    }
  );

  Address.associate = (models) => {
    Address.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
    });

    Address.hasMany(models.Order, {
      foreignKey: 'address_id',
      as: 'orders',
    });
  };

  return Address;
};