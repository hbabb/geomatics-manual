import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Survey & Geomatics Technical Manual",
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        { label: "Manual overview", link: "/" },
        {
          label: "Introduction",
          items: [{ autogenerate: { directory: "introduction" } }],
        },
        {
          label: "Field Data Collection",
          items: [
            {
              label: "Illustrated feature library",
              link: "/field-collection/features/",
            },
          ],
        },
        {
          label: "Team Review",
          items: [
            { slug: "team-review" },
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
