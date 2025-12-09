## **README**

### **1. Overview**

This project is a full-stack Sales Dashboard application built to analyze retail transaction data. The system imports sales data from CSV into MongoDB and provides a high-performance API to support searching, filtering, sorting, and paginating large datasets. The frontend dashboard visualizes the processed data with live statistics to help understand sales insights, customer behavior, and revenue patterns. The platform is scalable and optimized for production-level performance.

---

### **2. Tech Stack**

| Layer            | Technology                                                         |
| ---------------- | ------------------------------------------------------------------ |
| Frontend         | React, Tailwind / Material UI, Axios                               |
| Backend          | Node.js, Express.js, Mongoose                                      |
| Database         | MongoDB                                                            |
| CSV Parsing      | csv-parser                                                         |
| Deployment Ready | Vercel (Frontend), Render / Railway / EC2 (Backend), MongoDB Atlas |

---

### **3. Search Implementation Summary**

- Search can be performed using **customer name or phone number**.
- Implemented using MongoDB **regex with case-insensitive match**:

  ```js
  query.$or = [
    { customer_name: { $regex: search, $options: "i" } },
    { phone_number: { $regex: search, $options: "i" } },
  ];
  ```

- Search and filters work together without affecting pagination or sorting.

---

### **4. Filter Implementation Summary**

Filters supported:

| Filter         | Field              |
| -------------- | ------------------ |
| Region         | `customer_region`  |
| Gender         | `gender`           |
| Category       | `product_category` |
| Payment Method | `payment_method`   |
| Date Range     | `date`             |

Implementation:

- Multi-select filters are passed as CSV param values (`?region=North,South`).
- Converted internally to `$in` queries.
- Date filter uses `$gte` and `$lte`.

Example:

```js
if (filters.region?.length) query.customer_region = { $in: filters.region };
```

---

### ↕ **5. Sorting Implementation Summary**

Sorting supports:

- Date (latest / oldest)
- Quantity (high / low)
- Customer Name (A–Z / Z–A)

Sorting mapped to:

```js
const sortOptions = {
  date_desc: { date: -1 },
  date_asc: { date: 1 },
  quantity_desc: { quantity: -1 },
  quantity_asc: { quantity: 1 },
  customerName_asc: { customer_name: 1 },
  customerName_desc: { customer_name: -1 },
};
```

---

### **6. Pagination Implementation Summary**

| Param      | Meaning             |
| ---------- | ------------------- |
| `page`     | Current page number |
| `pageSize` | Rows per page       |

Implementation:

```js
const skip = (page - 1) * pageSize;
Sales.find(query).skip(skip).limit(pageSize);
```

Returned in response:

```json
{
  "meta": {
    "total": 250,
    "page": 1,
    "pageSize": 10,
    "totalPages": 25
  }
}
```

---

### **7. Setup Instructions**

#### Backend Setup

```
cd backend
npm install
```

Create **.env** file:

```
MONGO_URI=<your MongoDB connection string>
PORT=5000
```

Run the CSV import script (only once):

```
node scripts/importCSVtoMongo.js
```

Start backend:

```
npm start
```

---

#### Frontend Setup

```
cd frontend
npm install
npm start
```

Configure API base URL in frontend `.env`:

```
REACT_APP_API_URL=http://localhost:5000
```

---

### Final Features Delivered

| Feature                 | Status                                           |
| ----------------------- | ------------------------------------------------ |
| CSV → MongoDB ingestion | ✔                                                |
| Search                  | ✔                                                |
| Multi-level Filters     | ✔                                                |
| Sorting                 | ✔                                                |
| Pagination              | ✔                                                |
| Stats in Dashboard      | ✔ (`totalUnits`, `totalAmount`, `totalDiscount`) |

---
