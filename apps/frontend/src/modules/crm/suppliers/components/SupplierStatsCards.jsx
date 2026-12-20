import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  Truck,
  CheckCircle2,
  Ban,
} from "lucide-react";

export default function SupplierStatsCards({
  suppliers = [],
}) {
  return (
    <CrudCards
      cards={[
        {
          title:
            "Fornecedores",

          value:
            suppliers.length,

          icon: Truck,
        },

        {
          title:
            "Ativos",

          value:
            suppliers.filter(
              (s) =>
                s.active
            ).length,

          icon:
            CheckCircle2,
        },

        {
          title:
            "Inativos",

          value:
            suppliers.filter(
              (s) =>
                !s.active
            ).length,

          icon: Ban,
        },
      ]}
    />
  );
}