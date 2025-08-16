module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define('Role', {
      role_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      role_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: {
          msg: 'Tên vai trò đã tồn tại'
        },
        validate: {
          notEmpty: { msg: 'Tên vai trò không được để trống' },
          len: {
            args: [2, 50],
            msg: 'Tên vai trò phải từ 2 đến 50 ký tự'
          }
        }
      },
      description: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
          len: {
            args: [0, 255],
            msg: 'Mô tả vai trò tối đa 255 ký tự'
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
      tableName: 'roles',
      timestamps: false
    }
  );

  // Quan hệ
  Role.associate = models => {
    Role.hasMany(models.User, {
      foreignKey: 'role_id',
      as: 'users'
    });
  };

  return Role;
};
