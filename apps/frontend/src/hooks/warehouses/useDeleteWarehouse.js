import { useMutation } from "@tanstack/react-query";

import warehouseService
  from "../../services/warehouse.service";

import { queryClient }
  from "../../services/queryClient";

export function useDeleteWarehouse() {
  return useMutation({
    mutationFn:
      warehouseService.remove,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["warehouses"],
      });
    },
  });
}