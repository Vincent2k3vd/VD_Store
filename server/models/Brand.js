module.exports = (sequelize, DataTypes) => {
    const Brand = sequelize.define('Brand', {
        brand_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        brand_name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: {
                name: 'unique_brand_name',
                msg: 'Tên thương hiệu là duy nhất'
            },
            validate: {
                notEmpty: { msg: 'Vui lòng nhập tên thương hiệu' },
                len: {
                    args: [2, 50],
                    msg: 'Tên thương hiệu phải dài từ 2 đến 50 ký tự'
                },
                is: {
                    args: /^[A-Za-z0-9\s\-\&]+$/i,
                    msg: 'Tên thương hiệu chứa các ký tự không hợp lệ'
                }
            }
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        }
    }, {
        tableName: 'brands',
        timestamps: true,
        paranoid: true,
        underscored: true
    });

    Brand.associate = (models) => {
        Brand.hasMany(models.Product, {
            foreignKey: 'brand_id',
            as: 'products'
        });
    };

    return Brand;
};
