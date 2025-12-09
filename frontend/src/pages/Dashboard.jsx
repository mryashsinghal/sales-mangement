import { useEffect, useState } from "react";
import { fetchSales } from "../services/sales.api";
import useFilterState from "../hooks/useFilterState";

import SearchBar from "../components/SearchBar";
import FiltersPanel from "../components/FiltersPanel";
import SortingDropdown from "../components/SortingDropdown";
import StatsPanel from "../components/StatsPanel";
import Table from "../components/Table";
import Pagination from "../components/Pagination";

export default function Dashboard() {
  const { state, update } = useFilterState();
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({});
  const [stats, setStats] = useState({
    totalUnits: 0,
    totalAmount: 0,
    totalDiscount: 0
  });

  const load = async () => {
    const res = await fetchSales({
      search: state.search,
      sort: state.sort,
      page: state.page,
      filters: state.filters
    });
    setRows(res.data);
    setMeta(res.meta);
    setStats(res.stats);
  };

  useEffect(() => {
    load();
  }, [state]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-semibold">Sales Management System</h1>
          <p className="text-sm text-gray-500 mt-1">Overview and filters</p>
        </div>

        <div className="flex items-center gap-4">
          <div style={{ minWidth: 320 }}>
            <SearchBar
              value={state.search}
              onChange={(v) => update({ search: v, page: 1 })}
            />
          </div>

         
         
        </div>
      </div>


      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1 overflow-x-auto">
          <div className="flex items-center">
            <FiltersPanel
              filters={state.filters}
              update={(f) => update({ filters: { ...state.filters, ...f }, page: 1 })}
            />
          </div>
        </div>

        <div className="w-auto flex-shrink-0 flex items-center">
          <SortingDropdown value={state.sort} onChange={(s) => update({ sort: s })} />
        </div>
      </div>

      
      <div className="mb-6">
        <StatsPanel stats={stats} />
      </div>

     
      <Table rows={rows} />

      {meta.totalPages > 1 && (
        <Pagination meta={meta} onChange={(p) => update({ page: p })} />
      )}
    </div>
  );
}