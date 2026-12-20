import CrudCards
  from "../../../../components/crud/CrudCards";

import {
  FolderTree,
  CheckCircle2,
  Ban,
} from "lucide-react";

export default function CategoryStatsCards({
  categories = [],
}) {
  return (
    <CrudCards
      cards={[
        {
          title: "Categorias",
          value:
            categories.length,

          icon:
            FolderTree,
        },

        {
          title: "Ativas",
          value:
            categories.filter(
              (c) =>
                c.active
            ).length,

          icon:
            CheckCircle2,
        },

        {
          title: "Inativas",
          value:
            categories.filter(
              (c) =>
                !c.active
            ).length,

          icon: Ban,
        },
      ]}
    />
  );
}