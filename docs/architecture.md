# 🏗 **System Architecture — Sales Analytics Dashboard**

---

## **1. Backend Architecture**

The backend is built using **Node.js + Express + MongoDB** following a modular and scalable service-based architecture.

### 🔹 Key Backend Components

| Layer          | Responsibility                                               |
| -------------- | ------------------------------------------------------------ |
| `server.js`    | Bootstraps server, connects DB, registers routes             |
| `routes/`      | API endpoint definitions                                     |
| `controllers/` | Validates requests, delegates processing to services         |
| `services/`    | Business logic (search, filters, sorting, pagination, stats) |
| `models/`      | Mongoose schema + MongoDB collection mapping                 |
| `scripts/`     | One-time CSV import job                                      |

### 🔹 Backend Features

- CSV dataset imported to MongoDB **once** (no CSV access during runtime)
- Highly optimized queries using MongoDB aggregation pipeline
- APIs respond with:
  `data + pagination meta + dashboard stats`
- Fully compatible with large datasets and heavy filtering workloads

---

## **2. Frontend Architecture**

The frontend is built using **React** with **component-based UI** and **state-driven dashboard visualization**.

### 🔹 Key Frontend Components

| Component          | Responsibility                          |
| ------------------ | --------------------------------------- |
| `Dashboard.jsx`    | Main state holder, fetches backend data |
| `Table.jsx`        | Renders paginated sales list            |
| `FiltersPanel.jsx` | Region/Gender/Category/Payment filters  |
| `StatsPanel.jsx`   | Displays global stats from backend      |
| `SearchBar.jsx`    | Search customer by name or phone        |
| `Pagination.jsx`   | Next/Prev page navigation               |

### 🔹 Frontend Behaviour

- Search, filters, pagination, and sorting update the backend query params
- API responses dynamically update:

  - Table
  - Stats

- No data stored locally — data is always live from backend

---

## **3. End-to-End Data Flow**

```
CSV → import script → MongoDB
        ↓
React (user interaction)
        ↓ (axios request)
Backend API
        ↓
Services build DB query (filters + search + sort + pagination)
        ↓
MongoDB Aggregate + Find
        ↓
API Response {data, meta, stats}
        ↓
React Dashboard updates UI
```

### Breakdown

| Step | Action                                                           |
| ---- | ---------------------------------------------------------------- |
| 1    | Admin runs import script to insert limited CSV rows into MongoDB |
| 2    | User interacts with Search, Filters, or Sorting                  |
| 3    | Dashboard builds query params and calls `/api/sales`             |
| 4    | Backend service creates MongoDB aggregation + pagination         |
| 5    | Backend returns paginated rows + stats                           |
| 6    | UI refreshes stats, charts, table                                |

---

## **4. Folder Structure**

### Backend

```
backend/
│ server.js
│ .env
│ package.json
│
├─ src/
│   ├─ routes/
│   │   └─ sales.routes.js
│   ├─ controllers/
│   │   └─ sales.controller.js
│   ├─ services/
│   │   └─ sales.service.js
│   ├─ models/
│   │   └─ Sales.js
│   ├─ db.js
│
├─ scripts/
│   └─ importCSVtoMongo.js
└─ data/
    └─ sales.csv
```

### Frontend

```
frontend/
│ package.json
│ .env
│
├─ src/
│   ├─ pages/
│   │   └─ Dashboard.jsx
│   ├─ components/
│   │   ├─ SearchBar.jsx
│   │   ├─ FiltersPanel.jsx
│   │   ├─ StatsPanel.jsx
│   │   ├─ Table.jsx
│   │   └─ Pagination.jsx
│   ├─ api/
│   │   └─ salesApi.js
│   ├─ hooks/
│   └─ context/
└─ public/
```

---

## **5. Module Responsibilities**

| Module                               | Responsibility                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------- |
| **CSV Import Script**                | Normalize raw CSV, extract allowed fields, insert in MongoDB in batches         |
| **Model (Sales.js)**                 | Schema definition, type mapping, field validation                               |
| **Service (sales.service.js)**       | Implements business logic: search, filter, sorting, pagination, dashboard stats |
| **Controller (sales.controller.js)** | Reads query params, triggers service, shapes API response                       |
| **Routes (sales.routes.js)**         | Public API endpoints `/api/sales`                                               |
| **Dashboard.jsx**                    | Central UI state management + API calls                                         |
| **Table Component**                  | Visualizes paginated sale results                                               |
| **FiltersPanel**                     | Collects & updates filtering selections                                         |
| **StatsPanel**                       | Displays `totalUnits`, `totalAmount`, `totalDiscount`                           |
| **Pagination Component**             | Handles dynamic page changes                                                    |

---

## ✔ Final Notes

- Database import is **one-time** → runtime never loads CSV
- Fully functional with **large datasets**
- Query efficiency is maintained using:

  - regex search
  - `$in` filters
  - `$gte / $lte` date range
  - `skip + limit` pagination
  - aggregation for stats
