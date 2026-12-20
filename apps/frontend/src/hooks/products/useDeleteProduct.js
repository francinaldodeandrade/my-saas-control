import { useMutation } from "@tanstack/react-query";

import { queryClient }
  from "../../services/queryClient";

import productService
  from "../../services/product.service";

export function useDeleteProduct() {
  return useMutation({
    mutationFn: productService.remove,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}