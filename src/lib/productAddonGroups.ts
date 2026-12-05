/**
 * A product's add-on groups, in either shape the backend sends (5 Dec 2026).
 *
 * Product detail (`/products/:id`, `/products/open/:id`) now returns
 * `addonGroups` as full groups: in the vendor's saved order, names already in
 * the asked language, inactive groups and options removed and `minSelectable`
 * adjusted to what is left. Render them as they come — no sorting here.
 *
 * Lists (`/products?…`) and older responses still carry plain ids, which have
 * to be read one by one from `/add-ons/:id`. `splitAddonGroups` separates the
 * two so a caller uses what it already has and fetches only the rest.
 *
 * No React, no network: `pnpm verify:addon-groups` runs this under bare Node.
 */

type TText = string | { en?: string; pt?: string } | null | undefined;

export type RawAddonOption = {
  name?: TText;
  sku: string;
  price?: number;
  isActive?: boolean;
  [key: string]: unknown;
};

export type RawAddonGroup = {
  _id: string;
  title?: TText;
  minSelectable?: number;
  maxSelectable?: number;
  isActive?: boolean;
  options?: RawAddonOption[];
  [key: string]: unknown;
};

const isGroup = (value: unknown): value is RawAddonGroup =>
  !!value && typeof value === "object" && typeof (value as { _id?: unknown })._id === "string";

/** The full groups already on the product, and the ids still to be fetched. */
export function splitAddonGroups(list: unknown): { groups: RawAddonGroup[]; ids: string[] } {
  const groups: RawAddonGroup[] = [];
  const ids: string[] = [];
  for (const item of Array.isArray(list) ? list : []) {
    if (typeof item === "string") ids.push(item);
    else if (isGroup(item)) groups.push(item);
  }
  return { groups, ids };
}

/** A text the backend may send resolved or as `{ en, pt }`. */
export function textOf(value: TText, lang: "en" | "pt"): string {
  if (typeof value === "string") return value;
  return value?.[lang] || value?.en || value?.pt || "";
}

/**
 * Ready to show: names as plain text, inactive groups and options out (the
 * populated response has already done this; ids fetched one by one haven't),
 * groups left without options out. The order is kept as given.
 */
export function readyAddonGroups<G extends RawAddonGroup>(groups: (G | null | undefined)[], lang: "en" | "pt") {
  return groups
    .filter((group): group is G => !!group && group.isActive !== false)
    .map((group) => ({
      ...group,
      title: textOf(group.title, lang),
      minSelectable: Number(group.minSelectable ?? 0),
      maxSelectable: Number(group.maxSelectable ?? 0),
      options: (group.options ?? [])
        .filter((option) => option.isActive !== false)
        .map((option) => ({ ...option, name: textOf(option.name, lang) })),
    }))
    .filter((group) => group.options.length > 0);
}
