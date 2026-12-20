import { useMutation } from "@tanstack/react-query";

import warehouseService
  from "../../services/warehouse.service";

import { queryClient }
  from "../../services/queryClient";

export function useUpdateWarehouse() {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }) =>
      warehouseService.update(
        id,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["warehouses"],
      });
    },
  });
}