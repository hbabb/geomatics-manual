import { globSync } from "node:fs";
import { fileURLToPath } from "node:url";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightThemeNord from "starlight-theme-nord";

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
      plugins: [starlightThemeNord()],
      customCss: ["./src/styles/custom.css", "./src/styles/mastec.css"],
      components: {
        Search: "./src/components/SearchAndTheme.astro",
        ThemeProvider: "./src/components/ManualThemeProvider.astro",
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
              label: "Illustrated feature library",
              link: "/field-collection/features/",
            },
            ...(hasPages("field-collection")
              ? [{ autogenerate: { directory: "field-collection" } }]
              : []),
          ],
        },
        ...subjectGroup("Remote Sensing", "remote-sensing"),
        ...subjectGroup("Office Procedures", "office"),
        ...subjectGroup("Quality Assurance and Quality Control", "quality"),
        ...subjectGroup("Software Workflows", "software"),
        {
          label: "Team Review",
          items: [
            { slug: "team-review" },
            { slug: "team-review/feature-code-discrepancies" },
            {
              label: "Technical review register",
              link: "/team-review/review-register/",
            },
          ],
        },
        {
          label: "Technical Reference",
          items: [
            { label: "Feature indexes", link: "/reference/feature-indexes/" },
            {
              label: "Linework control commands",
              link: "/reference/linework-commands/",
            },
          ],
        },
      ],
    }),
  ],
});
