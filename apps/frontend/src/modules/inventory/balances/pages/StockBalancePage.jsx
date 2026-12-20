import StockBalanceTable
  from "../components/StockBalanceTable";

import {
  useStockBalances,
} from "../hooks/useStockBalances";

export default function StockBalancePage() {
  const {
    data = [],
    isLoading,
  } = useStockBalances();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Saldos de Estoque
        </h1>

        <p className="text-slate-500">
          Consulta de saldo por
          depósito.
        </p>
      </div>

      {isLoading ? (
        <div>
          Carregando...
        </div>
      ) : (
        <StockBalanceTable
          data={data}
        />
      )}
    </div>
  );
}