import {
  useStockBalances,
} from "../../balances/hooks/useStockBalances";

export default function StockDashboardPage() {
  const {
    data = [],
  } = useStockBalances();

  const totalItems =
    data.length;

  const totalStock =
    data.reduce(
      (
        total,
        item
      ) =>
        total +
        Number(
          item.quantity ||
            0
        ),
      0
    );

  const totalReserved =
    data.reduce(
      (
        total,
        item
      ) =>
        total +
        Number(
          item.reservedQuantity ||
            0
        ),
      0
    );

  const totalAvailable =
    data.reduce(
      (
        total,
        item
      ) =>
        total +
        Number(
          item.availableQuantity ||
            0
        ),
      0
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard de Estoque
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h3>
            Produtos
          </h3>

          <p className="text-2xl font-bold">
            {totalItems}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h3>
            Saldo Total
          </h3>

          <p className="text-2xl font-bold">
            {totalStock}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h3>
            Reservado
          </h3>

          <p className="text-2xl font-bold text-orange-600">
            {
              totalReserved
            }
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h3>
            Disponível
          </h3>

          <p className="text-2xl font-bold text-green-600">
            {
              totalAvailable
            }
          </p>
        </div>
      </div>
    </div>
  );
}