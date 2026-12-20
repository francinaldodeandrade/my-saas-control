import {
  Filter,
  RotateCcw,
} from "lucide-react";

import "../../styles/crud.css";

export default function CrudFilters({
  title = "Filtros",
  activeFilters = 0,
  onClear,
  children,
}) {
  return (
    <div className="crud-filters">
      <div className="crud-filters-header">
        <div className="crud-filters-title">
          <Filter size={18} />

          <span>
            {title}

            {activeFilters > 0 &&
              ` (${activeFilters})`}
          </span>
        </div>

        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="
              crud-btn
              crud-btn-secondary
            "
          >
            <RotateCcw size={16} />

            Limpar
          </button>
        )}
      </div>

      <div className="crud-filters-grid">
        {children}
      </div>
    </div>
  );
}