const { Op } = require("sequelize");

function buildProductQuery({ search, category, brand, minPrice, maxPrice }) {
  const where = {};

  if (search) {
    where[Op.or] = [
      { product_name: { [Op.like]: `%${search}%` } },
      { description: { [Op.like]: `%${search}%` } }
    ];
  }

  if (category) where.category_id = category;
  if (brand) where.brand_id = brand;

  if (minPrice && maxPrice) {
    where.price = { [Op.between]: [parseFloat(minPrice), parseFloat(maxPrice)] };
  } else if (minPrice) {
    where.price = { [Op.gte]: parseFloat(minPrice) };
  } else if (maxPrice) {
    where.price = { [Op.lte]: parseFloat(maxPrice) };
  }

  return where;
}

module.exports = buildProductQuery;
