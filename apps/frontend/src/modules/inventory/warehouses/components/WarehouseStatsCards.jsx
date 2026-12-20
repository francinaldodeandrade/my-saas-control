import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  Warehouse,
  CheckCircle2,
  Ban,
} from "lucide-react";

export default function WarehouseStatsCards({
  warehouses = [],
}) {
  return (
    <CrudCards
      cards={[
        {
          title: "Depósitos",
          value:
            warehouses.length,
          icon: Warehouse,
        },

        {
          title: "Ativos",
          value:
            warehouses.filter(
              (w) => w.active
            ).length,
          icon:
            CheckCircle2,
        },

        {
          title: "Inativos",
          value:
            warehouses.filter(
              (w) => !w.active
            ).length,
          icon: Ban,
        },
      ]}
    />
  );
}