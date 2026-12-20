// import { useQuery }
//   from "@tanstack/react-query";

// import inventoryService
//   from "../../../../services/inventory.service";

// export function useStockBalances() {
//   return useQuery({
//     queryKey: [
//       "stock-balances",
//     ],

//     queryFn:
//       inventoryService
//         .getBalances,

//     refetchOnMount:
//       true,

//     refetchOnWindowFocus:
//       true,
//   });
// }

import { useQuery }
  from "@tanstack/react-query";

import stockService
  from "../../../../services/stock.service";

export function useStockBalances() {
  return useQuery({
    queryKey: [
      "stock-balances",
    ],

    queryFn:
      stockService.balances,

    staleTime: 0,

    refetchOnMount:
      true,

    refetchOnWindowFocus:
      true,
  });
}