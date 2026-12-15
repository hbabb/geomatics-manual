import { globSync } from "node:fs";
import { fileURLToPath } from "node:url";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

const docsDirectory = fileURLToPath(
  new URL("./src/content/docs/", import.meta.url),
);
const hasPages = (directory) =>
  globSync(`${directory}/**/*.{md,mdx,mdoc}`, { cwd: docsDirectory }).some(
    (path) => !path.split(/[\\/]/).at(-1).startsWith("_"),
  );
const subjectGroup = (label, directory) =>
  hasPages(directory)
    ? [{ label, items: [{ autogenerate: { directory } }] }]
    : [];

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Survey & Geomatics Technical Manual",
      customCss: ["./src/styles/custom.css", "./src/styles/mastec.css"],
      components: {
        PageTitle: "./src/components/ManualPageTitle.astro",
      },
      sidebar: [
        { label: "Manual overview", link: "/" },
        {
          label: "Introduction",
          items: [{ autogenerate: { directory: "introduction" } }],
        },
        ...subjectGroup("General Standards", "standards"),
        ...subjectGroup("Survey Control", "control"),
        ...subjectGroup("Equipment and Calibration", "equipment"),
        ...subjectGroup("Survey Procedures", "procedures"),
        {
          label: "Field Data Collection",
          items: [
            {
              label: "Field code index",
              link: "/reference/feature-indexes/codes/",
            },
            {
              label: "Feature library",
              link: "/field-collection/features/",
            },
            ...(hasPages("field-collection")
              ? [{ autogenerate: { directory: "field-collection" } }]
              : []),
          ],
        },
        {
          label: "Remote Sensing",
          items: [
            {
              label: "UAV Mapping",
              items: [
                { slug: "remote-sensing/uas-survey-control" },
                { slug: "remote-sensing/ground-targets-and-checkpoints" },
                { slug: "remote-sensing/uas-photogrammetry" },
                { slug: "remote-sensing/uas-lidar" },
                { slug: "remote-sensing/uas-accuracy-reporting" },
              ],
            },
            { slug: "remote-sensing/aerial-mapping" },
            { slug: "remote-sensing/usgs-3dep-lidar" },
            { slug: "remote-sensing/federal-photogrammetry" },
            { slug: "remote-sensing/mobile-lidar" },
          ],
        },
        ...subjectGroup("Office Procedures", "office"),
        ...subjectGroup("Quality Assurance and Quality Control", "quality"),
        ...subjectGroup("Software Workflows", "software"),
        ...subjectGroup("Forms and Checklists", "checklists"),
        {
          label: "Technical Reference",
          items: [
            { label: "Feature indexes", link: "/reference/feature-indexes/" },
            {
              label: "Linework control commands",
              link: "/reference/linework-commands/",
            },
            ...(hasPages("reference")
              ? [{ autogenerate: { directory: "reference" } }]
              : []),
          ],
        },
      ],
    }),
  ],
});
