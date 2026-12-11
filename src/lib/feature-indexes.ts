import { type LibraryRow, needsReview } from "./feature-library";
import { categories } from "./feature-schema";

export const indexRoot = "/reference/feature-indexes/";

const indexes = {
  codes: "Alphabetical baseline codes",
  "legacy-codes": "Legacy numeric codes",
  descriptions: "Alphabetical feature descriptions",
  categories: "Features by category",
  points: "Point features",
  lines: "Linear features",
  dtm: "Included DTM features",
  "non-dtm": "Excluded DTM features",
  "conditional-dtm": "Conditional DTM features",
  "technical-review": "Features requiring technical review",
  crosswalk: "CEC-to-SCDOT code cross-reference",
} as const;

export const indexLinks = Object.entries(indexes).map(([id, title]) => ({
  id: id as keyof typeof indexes,
  title,
  href: `${indexRoot}${id}/`,
}));

const numeric = new Intl.Collator("en", { numeric: true });
const firstLegacy = (row: LibraryRow) =>
  [...(row.baseline?.legacyCodes ?? [])].sort(numeric.compare)[0] ?? "";

export function groupsForIndex(id: keyof typeof indexes, rows: LibraryRow[]) {
  switch (id) {
    case "categories":
      return Object.entries(categories)
        .map(([slug, title]) => ({
          slug,
          title,
          rows: rows.filter((row) => row.feature.data.category === slug),
        }))
        .filter((group) => group.rows.length);
    case "codes":
      rows = rows
        .filter((row) => row.baseline?.code)
        .sort((a, b) =>
          numeric.compare(a.baseline?.code ?? "", b.baseline?.code ?? ""),
        );
      break;
    case "legacy-codes":
      rows = rows
        .filter(firstLegacy)
        .sort((a, b) => numeric.compare(firstLegacy(a), firstLegacy(b)));
      break;
    case "descriptions":
      rows = [...rows].sort((a, b) =>
        a.feature.data.description.localeCompare(b.feature.data.description),
      );
      break;
    case "points":
    case "lines":
      rows = rows.filter(
        (row) =>
          row.feature.data.geometry === (id === "points" ? "point" : "line"),
      );
      break;
    case "dtm":
    case "non-dtm":
    case "conditional-dtm": {
      const classification = {
        dtm: "included",
        "non-dtm": "excluded",
        "conditional-dtm": "conditional",
      }[id];
      return (["baseline", "scdot"] as const).map((standard) => ({
        slug: standard,
        title: standard === "baseline" ? "Baseline" : "SCDOT reference",
        rows: rows.filter(
          (row) => row[standard]?.dtm?.classification === classification,
        ),
      }));
    }
    case "technical-review":
      rows = rows.filter(needsReview);
      break;
  }
  return [{ slug: "", title: "", rows }];
}
