"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import type { AddonGroupsBySku } from "@/lib/requiredAddons";
import { splitAddonGroups } from "@/lib/productAddonGroups";

interface AddonGroup {
  _id: string;
  minSelectable?: number;
  options?: { sku: string }[];
}

/**
 * The required add-on groups of the cart's products, by add-on sku — what
 * `isAddonDecrementBlocked` needs to tell "the last sauce" from "one of two
 * sauces". See `lib/requiredAddons.ts`.
 *
 * Only lines that have a required add-on are looked up, and only required
 * groups are kept. `GET /products?_id=…&_id=…` answers for several products in
 * one call; groups it sends as ids are read from `/add-ons/{id}`, full ones
 * are used as they are.
 */
export function useCartAddonGroups(
  items: { productId: string; addons?: { minSelectable?: number }[] }[] | undefined,
) {
  const productIds = [
    ...new Set(
      (items ?? [])
        .filter((i) => i.addons?.some((a) => (a.minSelectable ?? 0) > 0))
        .map((i) => i.productId),
    ),
  ].sort();

  return useQuery({
    queryKey: ["cart", "addon-groups", productIds],
    enabled: productIds.length > 0,
    staleTime: 5 * 60_000,
    queryFn: async ({ signal }): Promise<AddonGroupsBySku> => {
      const params = new URLSearchParams();
      for (const id of productIds) params.append("_id", id);
      const res = await apiClient.get(`/products?${params}`, { signal });
      const products: { addonGroups?: unknown[] }[] = res.data?.data ?? [];
      // Full groups when the backend sends them (product detail since 5 Dec
      // 2026, with `minSelectable` already adjusted to the active options);
      // ids are read one by one, as before.
      const split = products.map((p) => splitAddonGroups(p.addonGroups));
      const given = split.flatMap((s) => s.groups) as AddonGroup[];
      const groupIds = [...new Set(split.flatMap((s) => s.ids))];

      const fetched = await Promise.all(
        groupIds.map((id) =>
          apiClient
            .get(`/add-ons/${id}`, { signal })
            .then((r) => r.data?.data as AddonGroup | undefined),
        ),
      );
      const groups = [...given, ...fetched];

      const bySku: AddonGroupsBySku = {};
      for (const group of groups) {
        if (!group || !((group.minSelectable ?? 0) > 0)) continue;
        for (const option of group.options ?? []) {
          bySku[option.sku] = {
            groupId: group._id,
            minSelectable: group.minSelectable ?? 0,
          };
        }
      }
      return bySku;
    },
  });
}
