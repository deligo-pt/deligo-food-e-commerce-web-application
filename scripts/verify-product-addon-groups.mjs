// pnpm verify:addon-groups — the product's add-on groups in either shape (5 Dec 2026).
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const g = await import(join(root, "src/lib/productAddonGroups.ts"));

let passed = 0, failed = 0;
const check = (name, ok, detail) => {
  if (ok) { passed++; console.log(`  PASS  ${name}`); }
  else { failed++; console.log(`  FAIL  ${name}${detail === undefined ? "" : `  → ${detail}`}`); }
};
const group = (id, opts, extra = {}) => ({ _id: id, title: `T${id}`, minSelectable: 0, maxSelectable: 1, options: opts, ...extra });
const opt = (sku, extra = {}) => ({ sku, name: sku, price: 1, ...extra });

console.log("\nsplitAddonGroups");
const s1 = g.splitAddonGroups([group("b", [opt("x")]), "id1", group("a", [opt("y")]), "id2", null, 5, {}]);
check("full groups kept, in order", s1.groups.map((x) => x._id).join() === "b,a");
check("ids collected", s1.ids.join() === "id1,id2");
check("junk ignored", s1.groups.length + s1.ids.length === 4);
check("not an array → empty", g.splitAddonGroups(undefined).groups.length === 0 && g.splitAddonGroups("x").ids.length === 0);

console.log("\nreadyAddonGroups");
const r = g.readyAddonGroups([
  group("2", [opt("b"), opt("a")]),
  group("1", [opt("c", { isActive: false })]),
  group("3", [opt("d")], { isActive: false }),
  undefined,
  group("4", [opt("e")], { title: { en: "Sauces", pt: "Molhos" } }),
], "pt");
check("vendor's order kept (no sorting)", r.map((x) => x._id).join() === "2,4", r.map((x) => x._id).join());
check("options' order kept", r[0].options.map((o) => o.sku).join() === "b,a");
check("group with no active option dropped", !r.some((x) => x._id === "1"));
check("inactive group dropped", !r.some((x) => x._id === "3"));
check("bilingual title → current language", r[1].title === "Molhos");
check("plain-text title kept", r[0].title === "T2");
check("textOf falls back to the other language", g.textOf({ en: "Hi" }, "pt") === "Hi");
check("textOf of nothing → ''", g.textOf(undefined, "en") === "");

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
