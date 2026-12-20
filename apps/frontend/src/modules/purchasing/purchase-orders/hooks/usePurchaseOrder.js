import { useQuery }
  from "@tanstack/react-query";

import purchaseOrderService
  from "../../../../services/purchaseOrder.service";

export function usePurchaseOrder(
  id
) {
  return useQuery({
    queryKey: [
      "purchase-order",
      id,
    ],

    queryFn: () =>
      purchaseOrderService.findById(
        id
      ),

    enabled: !!id,

    staleTime: 0,

    refetchOnMount:
      true,

    refetchOnWindowFocus:
      true,
  });
}