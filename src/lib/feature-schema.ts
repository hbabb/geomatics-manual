import { z } from "astro/zod";

export const featureId = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const code = z.string().regex(/^[A-Z0-9][A-Z0-9._+-]*$/);

export const categories = {
  "control-and-monumentation": "Control and monumentation",
  "buildings-and-structures": "Buildings and structures",
  planimetry: "General planimetric features",
  "pavement-and-roadways": "Pavement and roadways",
  "ground-topography": "Ground topography",
  "vegetation-and-landscaping": "Vegetation and landscaping",
  "storm-drainage": "Storm drainage",
  "sanitary-sewer": "Sanitary sewer",
  "water-utilities": "Water utilities",
  "gas-utilities": "Gas utilities",
  "electric-utilities": "Electric utilities",
  "communications-utilities": "Communications utilities",
  "miscellaneous-utilities": "Miscellaneous utilities",
  "bridges-and-culverts": "Bridges and culverts",
  railroads: "Railroads",
  environmental: "Environmental features",
  geotechnical: "Geotechnical features",
  landfills: "Landfills",
  "stream-and-ecosystem-restoration": "Stream and ecosystem restoration",
} as const;

export const dtmLabels = {
  included: "Included",
  excluded: "Excluded",
  conditional: "Conditional",
  unknown: "Unknown",
  "requires-review": "Requires review",
} as const;

const geometry = z.enum(["point", "line", "area", "unknown"]);
const status = z.enum(["draft", "requires-review", "reviewed"]);
const dtm = z.enum(
  Object.keys(dtmLabels) as [
    keyof typeof dtmLabels,
    ...(keyof typeof dtmLabels)[],
  ],
);
export const sourceReference = z.strictObject({
  document: z.enum(["cec", "scdot"]),
  section: text,
  pdfPages: text
    .regex(/^[1-9]\d*(?:[–-][1-9]\d*)?(?:, [1-9]\d*(?:[–-][1-9]\d*)?)*$/)
    .refine(
      (pages) =>
        pages.split(", ").every((range) => {
          const [start, end] = range.split(/[–-]/).map(Number);
          return end === undefined || end >= start;
        }),
      "PDF page ranges must be in ascending order",
    ),
  printedPages: text.optional(),
});
const sources = z.array(sourceReference).min(1);
const review = z.strictObject({
  issue: text,
  note: text,
});

export const physicalFeatureSchema = z.strictObject({
  title: text,
  category: z.enum(
    Object.keys(categories) as [
      keyof typeof categories,
      ...(keyof typeof categories)[],
    ],
  ),
  geometry,
  description: text,
  status,
  sources,
  review: z.array(review).default([]),
});

const mapping = z.strictObject({
  code: code.optional(),
  legacyCodes: z.array(z.string().regex(/^\d+$/)).default([]),
  aliases: z.array(code).default([]),
  sourceCodes: z
    .array(z.strictObject({ code, source: sourceReference }))
    .default([]),
  status,
  reconciliation: z.enum([
    "equivalent",
    "cec-only",
    "scdot-only",
    "provisionally-adopted",
    "code-collision",
    "ambiguous-match",
    "geometry-conflict",
    "dtm-conflict",
    "requires-review",
  ]),
  geometry: geometry.optional(),
  dtm: z
    .strictObject({ classification: dtm, note: text.optional() })
    .optional(),
  attributes: z.array(text).default([]),
  examples: z.array(text).default([]),
  exception: z.strictObject({ reason: text, sources }).optional(),
  sources,
  review: review.optional(),
});

const command = z.strictObject({
  code,
  title: text,
  syntax: text,
  behavior: text,
  examples: z.array(text).default([]),
  sources,
});

export const codingStandardSchema = z.strictObject({
  name: text,
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  role: z.enum(["baseline", "reference"]),
  conventions: z
    .strictObject({
      point: z.strictObject({ codeLength: z.number().int().positive() }),
      line: z.strictObject({
        codeLength: z.number().int().positive(),
        requiresIdentifier: z.boolean(),
        identifierRange: z
          .strictObject({
            min: z.number().int().nonnegative(),
            max: z.number().int().nonnegative(),
          })
          .refine(({ min, max }) => min <= max)
          .optional(),
      }),
      multipleCoding: z.strictObject({
        enabled: z.boolean(),
        symbolFirst: z.boolean(),
      }),
      sources,
    })
    .optional(),
  commands: z.record(featureId, command).default({}),
  features: z.record(featureId, mapping),
});

export const sourceLabels = {
  cec: "CEC Survey Manual",
  scdot: "SCDOT Preconstruction Survey Manual",
};

export function formatSource(reference: z.infer<typeof sourceReference>) {
  const printed = reference.printedPages
    ? ` (printed ${reference.printedPages})`
    : "";
  return `${sourceLabels[reference.document]}, ${reference.section}, PDF ${reference.pdfPages}${printed}`;
}
