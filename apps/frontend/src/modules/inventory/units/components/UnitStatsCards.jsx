import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  Scale,
} from "lucide-react";

export default function UnitStatsCards({
  units = [],
}) {
  return (
    <CrudCards
      cards={[
        {
          title:
            "Unidades",

          value:
            units.length,

          icon: Scale,
        },
      ]}
    />
  );
}