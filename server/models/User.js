module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
      user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      username: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Họ và tên không được để trống' },
          len: {
            args: [2, 100],
            msg: 'Họ và tên phải từ 2 đến 100 ký tự'
          }
        }
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: {
          msg: 'Email đã được sử dụng'
        },
        validate: {
          notEmpty: { msg: 'Email không được để trống' },
          isEmail: { msg: 'Email không hợp lệ' }
        }
      },
      password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Mật khẩu không được để trống' },
          len: {
            args: [8, 255],
            msg: 'Mật khẩu phải từ 8 ký tự trở lên'
          }
        }
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: {
            args: /^[0-9]{8,15}$/,
            msg: 'Số điện thoại chỉ được chứa số và từ 8 đến 15 chữ số'
          }
        }
      },
      avatar: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        validate: {
          isDate: { msg: 'Ngày sinh không hợp lệ' }
        }
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: { msg: 'Mã vai trò phải là số nguyên' }
        },
        defaultValue: 1, 
        references: {
          model: 'roles',
          key: 'role_id'
        }
        
      },
      verify: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      created_at: {
        type: DataTypes.DATE,
      },
      updated_at: {
        type: DataTypes.DATE,
      },
      last_login_at: {
        type: DataTypes.DATE,
      }
    },
    {
      tableName: 'users',
      timestamps: false
    }
  );

  // Quan hệ
  User.associate = models => {
    User.belongsTo(models.Role, {
      foreignKey: 'role_id',
      as: 'role'
    });
  };

  return User;
};
