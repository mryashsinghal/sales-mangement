import { useState } from "react";

export default function useFilterState() {
  const [state, setState] = useState({
    search: "",
    filters: {
      region: [],
      gender: [],
      ageRange: [null, null],
      productCategory: [],
      tags: [],
      paymentMethod: [],
      customerType: [],
      startDate: null,
      endDate: null,
    },
    sort: "date_desc",
    page: 1
  });

  const update = (obj) => setState((prev) => ({ ...prev, ...obj }));

  return { state, update };
}
