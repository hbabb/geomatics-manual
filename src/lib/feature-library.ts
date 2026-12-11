import { getCollection, type CollectionEntry } from "astro:content";

type Standard = CollectionEntry<"codingStandards">;
export type Mapping = Standard["data"]["features"][string];

const reviewRequired = new Set<Mapping["reconciliation"]>([
  "code-collision",
  "ambiguous-match",
  "geometry-conflict",
  "dtm-conflict",
  "requires-review",
]);

export const featureRoot = "/field-collection/features/";
export const featureUrl = (id: string) => `${featureRoot}${id}/`;

export async function loadFeatureLibrary() {
  const [entries, standards] = await Promise.all([
    getCollection("features"),
    getCollection("codingStandards"),
  ]);
  const features = entries.sort(
    (a, b) =>
      a.data.title.localeCompare(b.data.title) || a.id.localeCompare(b.id),
  );
  const featuresById = new Map(
    features.map((feature) => [feature.id, feature]),
  );
  const baseline = standards.find(
    ({ id, data }) => id === "baseline" && data.role === "baseline",
  );
  const scdot = standards.find(
    ({ id, data }) => id === "scdot" && data.role === "reference",
  );
  const errors: string[] = [];

  if (
    !baseline ||
    !scdot ||
    standards.filter(({ data }) => data.role === "baseline").length !== 1
  ) {
    throw new Error(
      "Expected one baseline standard and an SCDOT reference standard.",
    );
  }

  for (const standard of standards) {
    const { conventions, features: mappings } = standard.data;
    const claimed = new Map<string, { id: string; mapping: Mapping }>();
    const commandCodes = new Set<string>();
    for (const command of Object.values(standard.data.commands)) {
      if (commandCodes.has(command.code))
        errors.push(`${standard.id}: duplicate command ${command.code}`);
      commandCodes.add(command.code);
    }

    for (const [id, mapping] of Object.entries(mappings)) {
      const location = `${standard.id}/${id}`;
      const physical = featuresById.get(id);
      if (!physical) {
        errors.push(`${location}: missing physical feature`);
        continue;
      }
      const requiresReview =
        !mapping.code ||
        reviewRequired.has(mapping.reconciliation) ||
        mapping.status === "requires-review" ||
        mapping.dtm?.classification === "requires-review";
      if (requiresReview && !mapping.review)
        errors.push(`${location}: a review issue and note are required`);
      if (
        mapping.geometry &&
        mapping.geometry !== physical.data.geometry &&
        physical.data.geometry !== "unknown" &&
        !mapping.review
      ) {
        errors.push(`${location}: differing geometry requires a review issue`);
      }
      if (!mapping.code) continue;
      const other = claimed.get(mapping.code);
      if (other) {
        if (standard.data.role === "baseline") {
          errors.push(
            `${location}: duplicate canonical code ${mapping.code}, already assigned to ${other.id}`,
          );
        } else if (!mapping.review || !other.mapping.review) {
          errors.push(
            `${location}: repeated reference code ${mapping.code} requires review for both mappings`,
          );
        }
      }
      claimed.set(mapping.code, { id, mapping });
      if (standard.data.role !== "baseline") continue;
      const geometry = mapping.geometry ?? physical.data.geometry;
      if (
        mapping.reconciliation === "provisionally-adopted" &&
        (!["point", "line"].includes(geometry) ||
          mapping.exception ||
          mapping.sources.some(({ document }) => document === "cec") ||
          mapping.sourceCodes.some(({ source }) => source.document === "cec") ||
          scdot.data.features[id]?.code !== mapping.code)
      ) {
        errors.push(
          `${location}: provisional adoption requires a matching SCDOT code and a compatible geometry without a CEC mapping or exception`,
        );
      }
      if (!conventions) {
        errors.push(
          `${location}: baseline conventions are required for assigned codes`,
        );
      } else if (geometry === "point" || geometry === "line") {
        const codeLength = conventions[geometry].codeLength;
        if (
          (!/^[A-Z]+$/.test(mapping.code) ||
            mapping.code.length !== codeLength) &&
          !mapping.exception
        ) {
          errors.push(
            `${location}: ${mapping.code} requires a documented ${geometry} coding exception`,
          );
        }
      } else if (!mapping.exception) {
        errors.push(
          `${location}: baseline code requires point or line geometry or a documented exception`,
        );
      }
    }
  }

  for (const feature of features) {
    if (
      !standards.some(({ data }) => Object.hasOwn(data.features, feature.id))
    ) {
      errors.push(`${feature.id}: feature has no coding standard mapping`);
    }
    if (
      feature.data.status === "requires-review" &&
      !feature.data.review.length
    ) {
      errors.push(
        `${feature.id}: a feature requiring review must reference an issue`,
      );
    }
  }
  const classified = new Set(["included", "excluded", "conditional"]);
  for (const feature of features) {
    const current = baseline.data.features[feature.id];
    const reference = scdot.data.features[feature.id];
    const currentDtm = current?.dtm?.classification;
    const referenceDtm = reference?.dtm?.classification;
    const hasIssue =
      current?.review || reference?.review || feature.data.review.length > 0;
    if (
      currentDtm &&
      referenceDtm &&
      currentDtm !== referenceDtm &&
      classified.has(currentDtm) &&
      classified.has(referenceDtm) &&
      !hasIssue
    ) {
      errors.push(
        `${feature.id}: differing DTM classifications require a review issue`,
      );
    }
  }
  if (errors.length)
    throw new Error(
      `Feature library validation failed:\n${errors.map((error) => "- " + error).join("\n")}`,
    );

  const baselineMappings: Partial<Record<string, Mapping>> =
    baseline.data.features;
  const scdotMappings: Partial<Record<string, Mapping>> = scdot.data.features;
  const rows = features.map((feature) => ({
    feature,
    baseline: baselineMappings[feature.id],
    scdot: scdotMappings[feature.id],
  }));
  return { rows, baseline, scdot };
}

export type LibraryRow = Awaited<
  ReturnType<typeof loadFeatureLibrary>
>["rows"][number];

export function codesForFeature({ baseline, scdot }: LibraryRow) {
  const codes = new Map<string, string>();
  if (baseline?.code) {
    codes.set(
      baseline.code,
      baseline.reconciliation === "provisionally-adopted"
        ? "Provisional"
        : "Baseline",
    );
  }
  for (const alias of baseline?.aliases ?? []) {
    if (!codes.has(alias)) codes.set(alias, "Baseline alias");
  }
  for (const { code } of baseline?.sourceCodes ?? []) {
    if (!codes.has(code)) codes.set(code, "Recorded only");
  }
  if (scdot?.code && !codes.has(scdot.code)) {
    codes.set(scdot.code, "Recorded only");
  }
  return [...codes].map(([code, use]) => ({ code, use }));
}
