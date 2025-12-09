import querySales from "../services/sales.service.js";

function tryParseJSON(str) {
  if (!str || typeof str !== "string") return null;
  try {
    return JSON.parse(str);
  } catch (e) {
    return null;
  }
}

function ensureArrayLike(v) {
  if (v == null) return [];
  if (Array.isArray(v)) return v;
  return String(v).split(",").map((s) => s.trim()).filter(Boolean);
}

// Parse filters coming as bracketed query keys like filters[gender][0]=Male,
// or as filters (JSON string), or as top-level keys like region=North
function parseFiltersFromQuery(q) {
  const out = {};

  // 1) If filters is a JSON string or object, merge it first
  if (q.filters) {
    const parsed = tryParseJSON(q.filters);
    if (parsed && typeof parsed === "object") {
      Object.assign(out, parsed);
    } else if (typeof q.filters === "object") {
      Object.assign(out, q.filters);
    }
  }

  // 2) Collect simple top-level filter keys (e.g., ?region=North,South)
  const topLevelMap = {
    region: "region",
    gender: "gender",
    productCategory: "productCategory",
    product_category: "productCategory",
    paymentMethod: "paymentMethod",
    payment_method: "paymentMethod",
    startDate: "startDate",
    endDate: "endDate",
    customerType: "customerType",
    tags: "tags"
  };

  for (const [k, outKey] of Object.entries(topLevelMap)) {
    if (q[k] !== undefined) {
      // keep startDate/endDate as string, others as arrays
      if (outKey === "startDate" || outKey === "endDate") {
        out[outKey] = q[k];
      } else {
        out[outKey] = ensureArrayLike(q[k]);
      }
    }
  }

  // 3) Parse bracketed keys like filters[gender][0] or filters[gender]=Male
  // Matches keys that start with 'filters['
  for (const [key, val] of Object.entries(q)) {
    if (!key.startsWith("filters")) continue;
    // skip if this was handled by top-level q.filters (JSON)
    if (key === "filters") continue;

    // Extract segments between brackets: e.g. 'filters[gender][0]' -> ['gender','0']
    const segs = [];
    const re = /\[([^\]]*)\]/g;
    let m;
    while ((m = re.exec(key)) !== null) {
      segs.push(m[1]);
    }
    if (segs.length === 0) continue;

    const field = segs[0];
    const idx = segs[1]; // if present and numeric, it's an indexed array

    if (idx !== undefined && /^\d+$/.test(idx)) {
      // ensure array
      out[field] = out[field] || [];
      out[field][Number(idx)] = val;
    } else if (idx === undefined) {
      // filters[field]=value  OR filters[field][]=value (empty bracket yields '')
      if (out[field] === undefined) {
        // set to value (string) or array if we later find multiple entries
        out[field] = val;
      } else if (Array.isArray(out[field])) {
        out[field].push(val);
      } else {
        out[field] = [out[field], val];
      }
    } else {
      // non-numeric nested key (unlikely for current use), set as object
      out[field] = out[field] || {};
      out[field][idx] = val;
    }
  }

  // 4) Normalize known multi-select keys into arrays
  const multiKeys = ["region", "gender", "productCategory", "paymentMethod", "customerType", "tags"];
  for (const k of multiKeys) {
    if (out[k] === undefined) {
      out[k] = [];
    } else if (!Array.isArray(out[k])) {
      out[k] = ensureArrayLike(out[k]);
    } else {
      // compact and stringify items (remove empty holes from indexed writes)
      out[k] = out[k].map((x) => (x == null ? "" : String(x))).filter(Boolean);
    }
  }

  // Ensure startDate/endDate are either strings or null
  out.startDate = out.startDate || null;
  out.endDate = out.endDate || null;

  return out;
}

export default async function getSales(req, res) {
  console.log("Received Sales Request with query:", req.query);

  const top = req.query || {};

  const filters = parseFiltersFromQuery(top);

  const query = {
    search: top.search || "",
    sort: top.sort || "date_desc",
    page: Number(top.page) || 1,
    pageSize: Number(top.pageSize) || 10,
    filters
  };

  console.log("Parsed Sales Query:", query);

  try {
    const result = await querySales(query);
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Error querying sales:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
}