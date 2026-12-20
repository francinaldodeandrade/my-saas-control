import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  Users,
  CheckCircle2,
  Ban,
} from "lucide-react";

export default function CustomerStatsCards({
  customers = [],
}) {
  return (
    <CrudCards
      cards={[
        {
          title: "Clientes",
          value:
            customers.length,
          icon: Users,
        },

        {
          title: "Ativos",
          value:
            customers.filter(
              (c) => c.active
            ).length,
          icon:
            CheckCircle2,
        },

        {
          title: "Inativos",
          value:
            customers.filter(
              (c) => !c.active
            ).length,
          icon: Ban,
        },
      ]}
    />
  );
}