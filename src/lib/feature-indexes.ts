import { codesForFeature, type LibraryRow } from "./feature-library";
import { categories } from "./feature-schema";

export const indexRoot = "/reference/feature-indexes/";

const indexes = {
  codes: "Alphabetical field codes",
  "legacy-codes": "Legacy numeric codes",
  descriptions: "Alphabetical feature descriptions",
  categories: "Features by category",
  points: "Point features",
  lines: "Linear features",
  dtm: "Included DTM features",
  "non-dtm": "Excluded DTM features",
  "conditional-dtm": "Conditional DTM features",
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
      rows = rows.filter(
        (row) => row.baseline?.dtm?.classification === classification,
      );
      break;
    }
  }
  return [{ slug: "", title: "", rows }];
}

export function groupFieldCodes(rows: LibraryRow[]) {
  const entries = rows
    .flatMap((row) =>
      codesForFeature(row).map((record) => ({
        ...record,
        feature: row.feature,
      })),
    )
    .sort(
      (a, b) =>
        numeric.compare(a.code, b.code) ||
        a.feature.data.title.localeCompare(b.feature.data.title),
    );
  const groups = Map.groupBy(entries, ({ code }) => code[0].toUpperCase());
  return [...groups].map(([letter, entries]) => ({
    heading: letter,
    slug: `code-${letter.toLowerCase()}`,
    entries,
  }));
}
