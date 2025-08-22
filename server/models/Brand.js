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
            },
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        is_delete:{
            type: DataTypes.BOOLEAN,
            defaultValue: false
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
