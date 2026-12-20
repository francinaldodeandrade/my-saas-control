import { useMutation } from "@tanstack/react-query";

import supplierService
  from "../../services/supplier.service";

import { queryClient }
  from "../../services/queryClient";

export function useDeleteSupplier() {
  return useMutation({
    mutationFn:
      supplierService.remove,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["suppliers"],
      });
    },
  });
}