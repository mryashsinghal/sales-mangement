import Sales from "../models/Sales.js";

async function querySales({ search, filters, sort, page, pageSize }) {
  const query = {};

  // SEARCH
  if (search) {
    query.$or = [
      { customer_name: { $regex: search, $options: "i" } },
      { phone_number: { $regex: search, $options: "i" } }
    ];
  }

  // FILTERS
  if (filters.region?.length) query.customer_region = { $in: filters.region };
  if (filters.gender?.length) query.gender = { $in: filters.gender };
  if (filters.productCategory?.length) query.product_category = { $in: filters.productCategory };
  if (filters.paymentMethod?.length) query.payment_method = { $in: filters.paymentMethod };

  // DATE RANGE
  if (filters.startDate || filters.endDate) {
    query.date = {};
    if (filters.startDate) query.date.$gte = new Date(filters.startDate);
    if (filters.endDate) query.date.$lte = new Date(filters.endDate);
  }

  // SORT OPTIONS
  const sortOptions = {
    date_desc: { date: -1 },
    date_asc: { date: 1 },
    quantity_desc: { quantity: -1 },
    quantity_asc: { quantity: 1 },
    customerName_asc: { customer_name: 1 },
    customerName_desc: { customer_name: -1 }
  };

  const skip = (page - 1) * pageSize;

  // Fetch paginated data + stats in parallel
  const [data, total, statsAgg] = await Promise.all([
    Sales.find(query).sort(sortOptions[sort] || { date: -1 }).skip(skip).limit(pageSize),
    Sales.countDocuments(query),
    Sales.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          totalUnits: { $sum: "$quantity" },
          totalAmount: { $sum: "$total_amount" },
          totalFinalAmount: { $sum: "$final_amount" } // needed to compute discount
        }
      }
    ])
  ]);

  // Build stats expected by Dashboard
  let stats = {
    totalUnits: 0,
    totalAmount: 0,
    totalDiscount: 0
  };

  if (statsAgg.length) {
    const s = statsAgg[0];
    stats.totalUnits = s.totalUnits || 0;
    stats.totalAmount = s.totalAmount || 0;
    stats.totalDiscount = (s.totalAmount - s.totalFinalAmount) || 0;
  }

  return {
    data,
    meta: {
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    },
    stats
  };
}

export default querySales;
