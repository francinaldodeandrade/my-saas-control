import { useQuery } from "@tanstack/react-query";
import unitService from "../../services/unit.service";

export function useUnits() {
  return useQuery({
    queryKey: ["units"],
    queryFn: unitService.list,
  });
}
