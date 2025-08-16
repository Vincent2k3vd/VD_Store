module.exports = (sequelize, DataTypes) => {
  const Shipping = sequelize.define(
    'Shipping',
    {
      shipping_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull: { msg: 'Tên phương thức giao hàng không được bỏ trống' },
          notEmpty: { msg: 'Tên phương thức giao hàng không được để trống' },
          len: {
            args: [2, 100],
            msg: 'Tên phương thức giao hàng phải từ 2 đến 100 ký tự',
          },
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
        validate: {
          len: {
            args: [0, 500],
            msg: 'Mô tả không được vượt quá 500 ký tự',
          },
        },
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0,
        validate: {
          notNull: { msg: 'Giá vận chuyển không được bỏ trống' },
          isDecimal: { msg: 'Giá vận chuyển phải là số hợp lệ' },
          min: {
            args: [0],
            msg: 'Giá vận chuyển không được nhỏ hơn 0',
          },
        },
      },
      estimated_days: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: 'Thời gian dự kiến không được bỏ trống' },
          isInt: { msg: 'Thời gian dự kiến phải là số nguyên' },
          min: { args: [1], msg: 'Thời gian dự kiến tối thiểu là 1 ngày' },
        },
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
        validate: {
          isIn: {
            args: [['active', 'inactive']],
            msg: 'Trạng thái không hợp lệ',
          },
        },
      },
    },
    {
      tableName: 'shippings',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        { fields: ['name'], unique: true },
        { fields: ['status'] },
      ],
    }
  );

  Shipping.associate = (models) => {
    Shipping.hasMany(models.Order, {
      foreignKey: 'shipping_id',
      as: 'orders',
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT', // tránh xoá shipping khi đã có đơn hàng
    });
  };

  return Shipping;
};