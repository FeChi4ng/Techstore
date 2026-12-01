import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/products";

export function useProducts() {
  return useQuery({
    queryKey: ["products", "laptops"],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 5,
  });
}
