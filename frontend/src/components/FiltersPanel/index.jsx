import Region from "./RegionFilter";
import Gender from "./GenderFilter";
import Age from "./AgeRangeFilter";
import Category from "./ProductCategoryFilter";
import Tags from "./TagsFilter";
import Payment from "./PaymentMethodFilter";
import DateRange from "./DateRangeFilter";
import { GrPowerReset } from "react-icons/gr";

const DEFAULT_FILTERS = {
  region: [],
  gender: [],
  ageRange: [null, null],
  productCategory: [],
  tags: [],
  paymentMethod: [],
  customerType: [],
  startDate: null,
  endDate: null,
};

export default function FiltersPanel({ filters = {}, update }) {
  const clearAll = () => {
    if (typeof update === "function") {
      update({ ...DEFAULT_FILTERS });
    }
  };

  return (
    <div className="flex items-center gap-3 py-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={clearAll}
          className="px-3 py-2 bg-gray-100 rounded-md border text-sm shadow-sm hover:bg-gray-200"
        >
         <GrPowerReset />
        </button>
      </div>

      <div className="flex gap-2 items-center overflow-x-auto" style={{ WebkitOverflowScrolling: "touch" }}>
        <Region filters={filters} update={update} />
        <Gender filters={filters} update={update} />
        <Age filters={filters} update={update} />
        <Category filters={filters} update={update} />
        <Tags filters={filters} update={update} />
        <Payment filters={filters} update={update} />
        <DateRange filters={filters} update={update} />
      </div>
    </div>
  );
}