module.exports = (sequelize, DataTypes) => {
  const Review = sequelize.define('Review', {
      review_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'products',
          key: 'product_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        validate: {
          notNull: {
            msg: 'Sản phẩm không được bỏ trống',
          },
          isInt: {
            msg: 'ID sản phẩm phải là số nguyên',
          },
          min: {
            args: [1],
            msg: 'ID sản phẩm không hợp lệ',
          },
        },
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
          notNull: {
            msg: 'Người dùng không được bỏ trống',
          },
          isInt: {
            msg: 'ID người dùng phải là số nguyên',
          },
          min: {
            args: [1],
            msg: 'ID người dùng không hợp lệ',
          },
        },
      },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: 'Đánh giá sao không được bỏ trống',
          },
          isInt: {
            msg: 'Số sao phải là số nguyên',
          },
          min: {
            args: [1],
            msg: 'Số sao tối thiểu là 1',
          },
          max: {
            args: [5],
            msg: 'Số sao tối đa là 5',
          },
        },
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true,
        validate: {
          len: {
            args: [0, 1000],
            msg: 'Nội dung đánh giá không được vượt quá 1000 ký tự',
          },
        },
      },
    },
    {
      tableName: 'reviews',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        { fields: ['product_id'] },
        { fields: ['user_id'] },
      ],
    }
  );

  Review.associate = (models) => {
    Review.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product',
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    Review.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });
  };

  return Review;
};
