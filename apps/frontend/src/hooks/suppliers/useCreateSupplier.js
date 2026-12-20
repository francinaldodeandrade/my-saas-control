import { useMutation } from "@tanstack/react-query";

import supplierService
  from "../../services/supplier.service";

import { queryClient }
  from "../../services/queryClient";

export function useCreateSupplier() {
  return useMutation({
    mutationFn:
      supplierService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["suppliers"],
      });
    },
  });
}