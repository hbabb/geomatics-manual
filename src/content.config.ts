import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import {
  codingStandardSchema,
  featureId,
  physicalFeatureSchema,
  sourceReference,
} from "./lib/feature-schema";

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  features: defineCollection({
    loader: glob({
      base: "./src/content/features",
      pattern: "*.md",
      generateId: ({ entry }) => featureId.parse(entry.slice(0, -3)),
    }),
    schema: ({ image }) =>
      physicalFeatureSchema.extend({
        illustrations: z
          .array(
            z.strictObject({
              image: image(),
              alt: z.string().trim().min(1),
              caption: z.string().trim().min(1),
              source: sourceReference,
            }),
          )
          .default([]),
      }),
  }),
  codingStandards: defineCollection({
    loader: glob({
      base: "./src/data/coding-standards",
      pattern: "*.yaml",
      generateId: ({ entry }) => featureId.parse(entry.slice(0, -5)),
    }),
    schema: codingStandardSchema,
  }),
};
