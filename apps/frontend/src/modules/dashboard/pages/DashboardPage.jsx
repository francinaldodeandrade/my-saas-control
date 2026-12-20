import KpiGrid from "../components/KpiGrid";
import InventoryAlerts from "../components/InventoryAlerts";
import LatestMovements from "../components/LatestMovements";
import LatestPurchaseOrders from "../components/LatestPurchaseOrders";
import OperationalSummary from "../components/OperationalSummary";

import { useDashboard } from "../../../hooks/dashboard/useDashboard";

export default function DashboardPage() {
  const { data } = useDashboard();

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-6">

      <KpiGrid
        metrics={[
          {
            title: "Produtos",
            value: data.products,
          },
          {
            title: "Clientes",
            value: data.customers,
          },
          {
            title: "Fornecedores",
            value: data.suppliers,
          },
          {
            title: "Compras",
            value: data.purchaseOrders,
          },
        ]}
      />

      <div className="grid grid-cols-3 gap-4">

        <InventoryAlerts
          items={data.lowStock || []}
        />

        <LatestMovements
          movements={data.movements || []}
        />

        <LatestPurchaseOrders
          orders={data.orders || []}
        />

      </div>

      <OperationalSummary
        summary={data}
      />

    </div>
  );
}