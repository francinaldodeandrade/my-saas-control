import { useQuery }
  from "@tanstack/react-query";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function usePurchaseOrders() {
  return useQuery({
    queryKey: [
      "purchase-orders",
    ],

    queryFn:
      purchaseOrderService.list,

    staleTime: 0,

    refetchOnMount:
      true,

    refetchOnWindowFocus:
      true,

    refetchInterval:
      5000,
  });
}