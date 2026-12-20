import { useQuery } from "@tanstack/react-query";
import productService from "../../services/product.service";

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () =>
      productService.findById(id),
    enabled: !!id,
  });
}
