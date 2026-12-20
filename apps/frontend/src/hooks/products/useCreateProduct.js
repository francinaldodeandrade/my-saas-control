import { useMutation } from "@tanstack/react-query";
import productService from "../../services/product.service";
import { queryClient } from "../../services/queryClient";

export function useCreateProduct() {
  return useMutation({
    mutationFn: productService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}
