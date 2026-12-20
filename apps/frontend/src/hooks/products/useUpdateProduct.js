import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../services/queryClient";
import productService from "../../services/product.service";

export function useUpdateProduct() {
  return useMutation({
    mutationFn: ({ id, payload }) =>
      productService.update(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}
