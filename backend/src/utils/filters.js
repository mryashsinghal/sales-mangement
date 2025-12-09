function applyFilters(row, filters = {}) {
  const {
    region = [],
    gender = [],
    ageRange = null,
    productCategory = [],
    tags = [],
    paymentMethod = [],
    customerType = [],
    startDate = null,
    endDate = null
  } = filters;

  const inArray = (val, arr) =>
    !arr?.length || arr.map(x => x.toLowerCase()).includes(String(val).toLowerCase());

  // Multi-select filters
  if (!inArray(row.customer_region, region)) return false;
  if (!inArray(row.gender, gender)) return false;
  if (!inArray(row.product_category, productCategory)) return false;
  if (!inArray(row.payment_method, paymentMethod)) return false;
  if (!inArray(row.customer_type, customerType)) return false;

  // Age range
  if (ageRange && Array.isArray(ageRange)) {
    const [min, max] = ageRange;
    const age = Number(row.age);
    if (min && age < min) return false;
    if (max && age > max) return false;
  }

  // Tags (OR match)
  if (tags?.length) {
    const tagLower = row.tags.map(t => t.toLowerCase());
    const match = tags.some(t => tagLower.includes(t.toLowerCase()));
    if (!match) return false;
  }

  // Date range
  if (startDate) {
    if (!row.date || row.date < new Date(startDate)) return false;
  }
  if (endDate) {
    if (!row.date || row.date > new Date(endDate)) return false;
  }

  return true;
}


export default applyFilters;