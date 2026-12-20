import { useMutation } from "@tanstack/react-query";

import categoryService
  from "../../services/category.service";

import { queryClient }
  from "../../services/queryClient";

export function useDeleteCategory() {
  return useMutation({
    mutationFn:
      categoryService.remove,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
  });
}