function sortRows(rows, sortParam) {
  if (!sortParam) return rows;

  // expected sortParam examples: "date_desc" (newest first), "date_asc", "quantity_desc", "quantity_asc", "customerName_asc", "customerName_desc"
  const [fieldRaw, orderRaw] = String(sortParam).split('_');
  const field = (fieldRaw || '').toLowerCase();
  const order = (orderRaw || '').toLowerCase() === 'asc' ? 'asc' : 'desc';

  const compare = (a, b) => {
    let va, vb;

    if (field === 'date') {
      va = a.date ? new Date(a.date).getTime() : 0;
      vb = b.date ? new Date(b.date).getTime() : 0;
    } else if (field === 'quantity') {
      va = a.quantity != null ? Number(a.quantity) : 0;
      vb = b.quantity != null ? Number(b.quantity) : 0;
    } else if (field === 'customername' || field === 'customername' || field === 'customer') {
      // we accept "customerName" user-provided strings; ensure normalization
      va = (a.customer_name || '').toLowerCase();
      vb = (b.customer_name || '').toLowerCase();
    } else {
      // fallback: no change
      return 0;
    }

    if (va < vb) return order === 'asc' ? -1 : 1;
    if (va > vb) return order === 'asc' ? 1 : -1;
    return 0;
  };

  // copy array to avoid mutating original
  return rows.slice().sort(compare);
}

export default sortRows;