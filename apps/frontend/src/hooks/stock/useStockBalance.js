import { useQuery } from "@tanstack/react-query";
import stockService from "../../services/stock.service";

export function useStockBalance() {
  return useQuery({
    queryKey: ["stock-balance"],
    queryFn: stockService.balance,
  });
}
